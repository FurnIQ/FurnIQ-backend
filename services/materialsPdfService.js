const PDFDocument = require('pdfkit');

const generateMaterialsPdf = (project, breakdown) => {
  const doc = new PDFDocument({ margin: 50 });

  doc.fontSize(20).text('Material Shopping List', { align: 'center' });
  doc.moveDown();

  doc.fontSize(12).text(`Project: ${project.clientName || 'N/A'}`);
  doc.text(`Furniture Type: ${project.furnitureType}`);
  doc.text(`Date: ${new Date().toLocaleDateString()}`);
  doc.moveDown();

  doc.fontSize(14).text('Materials Needed', { underline: true });
  doc.moveDown(0.5);

  doc.fontSize(12);
  for (const [material, data] of Object.entries(breakdown)) {
    doc.text(`${material}: ${data.boardsNeeded} board(s) (${data.totalArea.toFixed(0)} cm² needed)`);
  }

  doc.end();
  return doc;
};

module.exports = { generateMaterialsPdf };