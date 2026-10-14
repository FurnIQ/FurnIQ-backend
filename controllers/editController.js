const prisma = require('../prisma/client');
const { buildEditPrompt } = require('../services/editPromptBuilder');
const { generateComponentJson } = require('../services/aiService');
const { runAllChecks } = require('../services/validationService');
const { buildDescription } = require('../services/descriptionBuilder');
const { generateImage } = require('../services/imageGenService');
const { uploadToCloudinary } = require('../services/imageService');
const { checkAndDeductCredits, refundCredits } = require('../services/creditService');

const MAX_RETRIES = 2;
const EDIT_COST = 25;

const stripJsonFences = (text) => {
  return text.replace(/```json/gi, '').replace(/```/g, '').trim();
};

const editDesign = async (req, res) => {
  try {
    const { id } = req.params;
    const { instruction } = req.body;

    if (!instruction) {
      return res.status(400).json({ message: 'instruction is required' });
    }

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project || project.ownerId !== req.userId) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const design = await prisma.design.findFirst({
      where: { projectId: id },
      orderBy: { createdAt: 'desc' },
    });
    if (!design) {
      return res.status(404).json({ message: 'No design found for this project. Generate a design first.' });
    }

    const furnitureType = await prisma.furnitureType.findUnique({
      where: { name: design.furnitureType },
    });
    if (!furnitureType) {
      return res.status(400).json({
        message: `No matching furniture type found for "${design.furnitureType}"`,
      });
    }

    // deduct BEFORE any AI calls
    try {
      await checkAndDeductCredits(req.userId, EDIT_COST, 'edit_design');
    } catch (creditError) {
      return res.status(402).json({ message: creditError.message });
    }

    const roomDimensions = {
      roomWidth: project.roomWidth,
      roomHeight: project.roomHeight,
      roomDepth: project.roomDepth,
    };

    const pastEdits = await prisma.editHistory.findMany({
      where: { designId: design.id },
      orderBy: { createdAt: 'desc' },
      take: 3,
    });
    const recentInstructions = pastEdits.map((e) => e.instruction).reverse();

    await prisma.editHistory.create({
      data: {
        designId: design.id,
        previousComponentJson: design.componentJson,
        previousImageUrl: design.imageUrl,
        instruction,
      },
    });

    let attempts = 0;
    let validatedJson = null;
    let lastFailure = null;

    while (attempts <= MAX_RETRIES) {
      attempts++;

      const prompt = buildEditPrompt(design.componentJson, roomDimensions, furnitureType, instruction, recentInstructions);
      const rawResponse = await generateComponentJson(prompt, { temperature: 0.1 });
      let parsed;
      try {
        parsed = JSON.parse(stripJsonFences(rawResponse));
      } catch (parseError) {
        lastFailure = { valid: false, failedCheck: 'JSON.parse failed — AI response was not valid JSON' };
        continue;
      }

      const validationResult = runAllChecks(parsed, roomDimensions, furnitureType);

      if (validationResult.valid) {
        validatedJson = parsed;
        break;
      }

      lastFailure = validationResult;
    }

    if (!validatedJson) {
      // refund — the whole edit attempt failed after all retries
      await refundCredits(req.userId, EDIT_COST, 'edit_design_failed');
      console.error('Edit failed after all retries:', {
        projectId: id,
        designId: design.id,
        instruction,
        attempts,
        lastFailure,
      });
      return res.status(422).json({
        message: 'Edit could not be validated. Please try rephrasing your instruction. Your credits have been refunded.',
      });
    }

    // regenerate image — if THIS fails, still refund, since the whole action didn't complete
    let imageUrl;
    try {
      const description = buildDescription(validatedJson);
      const base64Image = await generateImage(description);
      imageUrl = await uploadToCloudinary(base64Image);
    } catch (imageError) {
      await refundCredits(req.userId, EDIT_COST, 'edit_design_image_failed');
      console.error(imageError);
      return res.status(500).json({ message: 'Edit succeeded but image generation failed. Your credits have been refunded.' });
    }

    const updatedDesign = await prisma.design.update({
      where: { id: design.id },
      data: {
        componentJson: validatedJson,
        imageUrl,view3dUnlocked: false,
      },
    });

    return res.status(200).json({
      message: 'Design edited successfully',
      designId: updatedDesign.id,
      imageUrl: updatedDesign.imageUrl,
      status: 'edited',
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong editing the design' });
  }
};

// undoEdit stays exactly as before, unchanged — no credit cost
const undoEdit = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project || project.ownerId !== req.userId) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const design = await prisma.design.findFirst({
      where: { projectId: id },
      orderBy: { createdAt: 'desc' },
    });
    if (!design) {
      return res.status(404).json({ message: 'No design found for this project.' });
    }

    const lastEdit = await prisma.editHistory.findFirst({
      where: { designId: design.id },
      orderBy: { createdAt: 'desc' },
    });
    if (!lastEdit) {
      return res.status(400).json({ message: 'No edits to undo' });
    }

    const restoredDesign = await prisma.design.update({
      where: { id: design.id },
      data: {
        componentJson: lastEdit.previousComponentJson,
        imageUrl: lastEdit.previousImageUrl, view3dUnlocked: false,
      },
    });

    await prisma.editHistory.delete({ where: { id: lastEdit.id } });

    return res.status(200).json({
      message: 'Edit undone successfully',
      designId: restoredDesign.id,
      imageUrl: restoredDesign.imageUrl,
      status: 'reverted',
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong undoing the edit' });
  }
};

module.exports = { editDesign, undoEdit };