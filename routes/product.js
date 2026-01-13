const express = require("express");
const PDFDocument = require("pdfkit");

const router = express.Router();

router.post("/", (req, res) => {
  const product = req.body;

  if (!product || !product.name) {
    return res.status(400).json({ message: "Invalid product data" });
  }

  const doc = new PDFDocument({
    size: "A4",
    margin: 50
  });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    "attachment; filename=product-details.pdf"
  );

  doc.pipe(res);

  doc
    .rect(0, 0, doc.page.width, 90)
    .fill("#1e293b");

  doc
    .fillColor("#ffffff")
    .fontSize(22)
    .font("Helvetica-Bold")
    .text("Royal Gas", 50, 30);

  doc
    .fontSize(12)
    .font("Helvetica")
    .text("Product Information Sheet", 50, 60);

  doc.moveDown(4);

  const cardTop = 120;

  doc
    .roundedRect(40, cardTop, doc.page.width - 80, 260, 10)
    .fill("#f8fafc");

  doc
    .fillColor("#0f172a")
    .fontSize(18)
    .font("Helvetica-Bold")
    .text("Product Details", 60, cardTop + 20);

  doc
    .moveTo(60, cardTop + 50)
    .lineTo(doc.page.width - 60, cardTop + 50)
    .strokeColor("#cbd5e1")
    .stroke();

  const labelX = 60;
  const valueX = 200;
  let y = cardTop + 80;

  const drawRow = (label, value) => {
    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#334155")
      .text(label, labelX, y);

    doc
      .font("Helvetica")
      .fillColor("#020617")
      .text(value ?? "-", valueX, y);

    y += 30;
  };

  drawRow("Product Name:", product.name);
  drawRow("Category:", product.category);
  drawRow("Status:", product.status);
  drawRow(
    "Created Date:",
    product.createdDate
      ? new Date(product.createdDate).toLocaleDateString()
      : "-"
  );

  doc
    .fontSize(10)
    .fillColor("#64748b")
    .text(
      `Generated on ${new Date().toLocaleString()}`,
      50,
      doc.page.height - 50,
      { align: "center" }
    );

  doc.end();
});

module.exports = router;
