const prisma = require('../prisma/client');
const { buildEditPrompt } = require('../services/editPromptBuilder');
const { generateComponentJson } = require('../services/aiService');
const { runAllChecks } = require('../services/validationService');
const { buildDescription } = require('../services/descriptionBuilder');
const { generateImage } = require('../services/imageGenService');
const { uploadToCloudinary } = require('../services/imageService');

const MAX_RETRIES = 2;

// strips ```json fences in case the model wraps its response despite instructions
const stripJsonFences = (text) => {
  return text.replace(/```json/gi, '').replace(/```/g, '').trim();
};

const editDesign = async (req, res) => {
  try {
    const { id } = req.params; // projectId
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

    const roomDimensions = {
      roomWidth: project.roomWidth,
      roomHeight: project.roomHeight,
      roomDepth: project.roomDepth,
    };

    // last 3 edit instructions, oldest first, for AI context
    const pastEdits = await prisma.editHistory.findMany({
      where: { designId: design.id },
      orderBy: { createdAt: 'desc' },
      take: 3,
    });
    const recentInstructions = pastEdits.map((e) => e.instruction).reverse();

    // save current state BEFORE changing anything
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
      const rawResponse = await generateComponentJson(prompt);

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
      console.error('Edit failed after all retries:', {
        projectId: id,
        designId: design.id,
        instruction,
        attempts,
        lastFailure,
      });
      return res.status(422).json({
        message: 'Edit could not be validated. Please try rephrasing your instruction.',
      });
    }

    // regenerate image from the newly edited componentJson
    const description = buildDescription(validatedJson);
    const base64Image = await generateImage(description);
    const imageUrl = await uploadToCloudinary(base64Image);

    const updatedDesign = await prisma.design.update({
      where: { id: design.id },
      data: {
        componentJson: validatedJson,
        imageUrl,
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

const undoEdit = async (req, res) => {
  try {
    const { id } = req.params; // projectId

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
        imageUrl: lastEdit.previousImageUrl,
      },
    });

    // consume the history row so undo can't be replayed twice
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