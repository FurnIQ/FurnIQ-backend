const prisma = require('../prisma/client');
const { buildDesignPrompt } = require('../services/promptBuilder');
const { generateComponentJson } = require('../services/aiService');
const { runAllChecks } = require('../services/validationService');
const { buildDescription } = require('../services/descriptionBuilder');
const { generateImage } = require('../services/imageGenService');
const { uploadToCloudinary } = require('../services/imageService');
const { checkAndDeductCredits, refundCredits } = require('../services/creditService');



const MAX_RETRIES = 2;

const generateDesign = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({ where: { id } });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.ownerId !== req.userId) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const furnitureType = await prisma.furnitureType.findUnique({
      where: { name: project.furnitureType },
    });

    if (!furnitureType) {
      return res.status(400).json({
        message: `No matching furniture type found for "${project.furnitureType}"`,
      });
    }

    const roomDimensions = {
      roomWidth: project.roomWidth,
      roomHeight: project.roomHeight,
      roomDepth: project.roomDepth,
    };

    const prompt = buildDesignPrompt(project, furnitureType);

    let attempts = 0;
    let validatedJson = null;
    let lastFailure = null;

    // Try up to 1 original attempt + MAX_RETRIES retries
    while (attempts <= MAX_RETRIES) {
      attempts++;

      const rawResponse = await generateComponentJson(prompt);

      let parsed;
      try {
        parsed = JSON.parse(rawResponse);
      } catch (parseError) {
        lastFailure = { valid: false, failedCheck: 'JSON.parse failed — AI response was not valid JSON' };
        continue; // skip validation, go straight to next retry
      }

      const validationResult = runAllChecks(parsed, roomDimensions, furnitureType);

      if (validationResult.valid) {
        validatedJson = parsed;
        break; // success — stop retrying
      }

      lastFailure = validationResult;
      // loop continues — tries again if attempts remain
    }

    // If we exhausted all attempts and never got a valid result
    if (!validatedJson) {
      console.error('Design generation failed after all retries:', {
        projectId: id,
        attempts,
        lastFailure,
        prompt,
      });
      return res.status(500).json({
        message: 'Failed to generate a valid design after multiple attempts. Please try again.',
      });
    }

    // Success — save to DB
    const design = await prisma.design.create({
      data: {
        projectId: id,
        furnitureType: project.furnitureType,
        componentJson: validatedJson,
      },
    });

    // Never send raw componentJson back — just id + status, per your doc's rule
    return res.status(201).json({
      message: 'Design generated successfully',
      designId: design.id,
      status: 'success',
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong generating the design' });
  }
};

const GENERATE_IMAGE_COST = 20;

const generateDesignImage = async (req, res) => {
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
      return res.status(404).json({ message: 'No design found for this project. Generate a design first.' });
    }

    // deduct BEFORE calling OpenAI
    try {
      await checkAndDeductCredits(req.userId, GENERATE_IMAGE_COST, 'generate_image');
    } catch (creditError) {
      return res.status(402).json({ message: creditError.message });
    }

    try {
      const furnitureType = await prisma.furnitureType.findUnique({
        where: { name: design.furnitureType },
      });

//       const description = buildDescription(design.componentJson, furnitureType.category);
//       // const base64Image = await generateImage(description);
//       const imageB64 = await generateImage(description, {
//   w: componentJson.totalWidth,
//   h: componentJson.totalHeight,
//   d: componentJson.totalDepth,
// });
//       const imageUrl = await uploadToCloudinary(imageB64);

const description = buildDescription(design.componentJson, furnitureType?.category, furnitureType.name);
const base64Image = await generateImage(description);
const imageUrl = await uploadToCloudinary(base64Image);

      const updatedDesign = await prisma.design.update({
        where: { id: design.id },
        data: { imageUrl },
      });

      return res.status(200).json({
        message: 'Image generated successfully',
        designId: updatedDesign.id,
        imageUrl: updatedDesign.imageUrl,
      });

    } catch (aiError) {
      // refund since the paid action actually failed
      await refundCredits(req.userId, GENERATE_IMAGE_COST, 'generate_image_failed');
      console.error(aiError);
      return res.status(500).json({ message: 'Something went wrong generating the image. Your credits have been refunded.' });
    }

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Something went wrong generating the image' });
  }
};

module.exports = { generateDesign, generateDesignImage };