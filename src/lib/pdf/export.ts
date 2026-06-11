export async function exportMarkdownToPdf(
  markdown: string,
  filename: string
): Promise<void> {
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  const lines = markdown.split("\n");

  for (const line of lines) {
    if (y > doc.internal.pageSize.getHeight() - margin) {
      doc.addPage();
      y = margin;
    }

    if (line.startsWith("# ")) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      const text = line.replace(/^#\s+/, "");
      doc.text(text, margin, y);
      y += 10;
    } else if (line.startsWith("## ")) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      const text = line.replace(/^##\s+/, "");
      y += 4;
      doc.text(text, margin, y);
      y += 8;
    } else if (line.startsWith("### ")) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      const text = line.replace(/^###\s+/, "");
      y += 3;
      doc.text(text, margin, y);
      y += 6;
    } else if (line.startsWith("- ")) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      const text = "• " + line.replace(/^-\s+/, "");
      const wrapped = doc.splitTextToSize(text, maxWidth);
      doc.text(wrapped, margin + 3, y);
      y += wrapped.length * 5;
    } else if (line.trim() === "") {
      y += 3;
    } else {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      const wrapped = doc.splitTextToSize(line, maxWidth);
      doc.text(wrapped, margin, y);
      y += wrapped.length * 5;
    }
  }

  doc.save(`${filename}.pdf`);
}
