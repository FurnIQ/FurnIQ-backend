const PDFDocument = require('pdfkit');

const generateQuotePdf = (project, costEstimate) => {
  const doc = new PDFDocument({ margin: 50 });

  doc.fontSize(20).text('Furniture Quote', { align: 'center' });
  doc.moveDown();

  doc.fontSize(12).text(`Client: ${project.clientName || 'N/A'}`);
  doc.text(`Furniture Type: ${project.furnitureType}`);
  doc.text(`Date: ${new Date().toLocaleDateString()}`);
  doc.moveDown();

  doc.fontSize(14).text('Cost Breakdown', { underline: true });
  doc.moveDown(0.5);

  doc.fontSize(12);
  doc.text(`Materials: ₦${costEstimate.materialCost.toLocaleString()}`);
  doc.text(`Labour: ₦${costEstimate.labourCost.toLocaleString()}`);
  doc.text(`Delivery: ₦${costEstimate.deliveryCost.toLocaleString()}`);
  doc.text(`Overhead: ₦${costEstimate.overhead.toLocaleString()}`);
  doc.moveDown(0.5);

  doc.fontSize(16).text(`Total: ₦${costEstimate.grandTotal.toLocaleString()}`, { underline: true });

  doc.end();
  return doc;
};

module.exports = { generateQuotePdf };