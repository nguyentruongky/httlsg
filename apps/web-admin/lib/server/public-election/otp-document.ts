import PDFDocument from "pdfkit";
import { join } from "node:path";
import QRCode from "qrcode";
import {
  PUBLIC_OTP_CARD_HEADER,
  PUBLIC_OTP_CARD_INSTRUCTIONS,
} from "@org/core";

export async function electionOtpDocument(
  title: string,
  items: Array<{ order: number; pin: string; usedAt: string | null }>,
  baseUrl?: string,
): Promise<Buffer> {
  const instructions = PUBLIC_OTP_CARD_INSTRUCTIONS.replace(
    " Mỗi mã chỉ dùng một lần.",
    "\nMỗi mã chỉ dùng một lần.",
  );
  // Keep each generated image with its card so rendering cannot use a different URL.
  const cards: Array<{ item: (typeof items)[number]; qrBuffer: Buffer }> = [];
  for (const item of items) {
    const qrUrl = new URL("/bau-cu", baseUrl ?? "http://localhost:5173");
    qrUrl.searchParams.set("code", item.pin);
    const qrBuffer = await QRCode.toBuffer(qrUrl.toString(), {
      width: 128,
      margin: 1,
      errorCorrectionLevel: "M",
    });
    cards.push({ item, qrBuffer });
  }

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 32,
      autoFirstPage: false,
      info: { Title: `Danh sách mã - ${title}`, Author: "Hội Thánh" },
    });
    const chunks: Buffer[] = [];
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("error", reject);
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    try {
      doc.font(
        process.env.ELECTION_PDF_FONT ??
          join(process.cwd(), "assets/NotoSans-Regular.ttf"),
      );
      for (const [index, { item, qrBuffer }] of cards.entries()) {
        if (index % 8 === 0) doc.addPage();
        const used = Boolean(item.usedAt);
        const secondaryColor = used ? "#686a65" : "#5e5c55";
        const width = (doc.page.width - 76) / 2;
        const height = (doc.page.height - 100) / 4;
        const x = 32 + (index % 2) * (width + 12);
        const y = 32 + Math.floor((index % 8) / 2) * (height + 12);
        doc.save();
        doc
          .roundedRect(x, y, width, height, 10)
          .fillAndStroke(
            used ? "#f1f1ef" : "#ffffff",
            used ? "#d2d3d0" : "#cfdacf",
          );
        const contentWidth = width - 24;
        const headerHeight = doc
          .fontSize(8)
          .heightOfString(PUBLIC_OTP_CARD_HEADER, {
            width: contentWidth,
            characterSpacing: 0,
          });
        doc
          .fillColor(secondaryColor)
          .text(PUBLIC_OTP_CARD_HEADER, x + 12, y + 10, {
            width: contentWidth,
            height: headerHeight,
            characterSpacing: 0,
            align: "center",
          });
        const titleY = y + 10 + headerHeight + 3;
        const titleHeight = Math.min(
          30,
          doc.fontSize(10).heightOfString(title, {
            width: contentWidth,
            characterSpacing: 0,
          }),
        );
        const dividerY = titleY + titleHeight + 4;
        doc
          .fillColor(used ? "#686a65" : "#215e3d")
          .text(title, x + 12, titleY, {
            width: contentWidth,
            height: titleHeight,
            characterSpacing: 0,
            align: "center",
            ellipsis: true,
          });
        doc
          .moveTo(x + 12, dividerY)
          .lineTo(x + width - 12, dividerY)
          .strokeColor(used ? "#d2d3d0" : "#e6e4dd")
          .stroke();

        // Reserve the instructions first, then fit the QR and PIN
        // side by side in the remaining space inside this card.
        const instructionsHeight = Math.min(
          28,
          doc.fontSize(7.5).heightOfString(instructions, {
            width: contentWidth,
            characterSpacing: 0,
            lineGap: 1,
          }),
        );
        const instructionsY = y + height - 12 - instructionsHeight;
        const bodyY = dividerY + 8;
        const bodyHeight = instructionsY - 8 - bodyY;
        const qrSize = Math.min(64, bodyHeight);
        const qrX = x + 12;
        const qrY = bodyY + (bodyHeight - qrSize) / 2;
        doc.image(qrBuffer, qrX, qrY, { width: qrSize, height: qrSize });

        const pinX = qrX + qrSize + 12;
        const pinWidth = x + width - 12 - pinX;
        const characterSpacing = 1;
        let pinFontSize = 20;
        doc.fontSize(pinFontSize);
        while (
          pinFontSize > 12 &&
          (doc.widthOfString(item.pin, { characterSpacing }) > pinWidth - 8 ||
            doc.currentLineHeight(true) > bodyHeight)
        ) {
          doc.fontSize(--pinFontSize);
        }
        const pinTextWidth = doc.widthOfString(item.pin, { characterSpacing });
        const pinY = bodyY + (bodyHeight - doc.currentLineHeight(true)) / 2;
        doc
          .fillColor(used ? "#686a65" : "#1a1a17")
          .text(item.pin, pinX + (pinWidth - pinTextWidth) / 2, pinY, {
            width: pinWidth,
            characterSpacing,
            lineBreak: false,
          });
        doc
          .fontSize(7.5)
          .fillColor(secondaryColor)
          .text(instructions, x + 12, instructionsY, {
            width: contentWidth,
            height: instructionsHeight,
            characterSpacing: 0,
            align: "center",
            lineGap: 1,
          });
        doc.restore();
      }
      if (!items.length) {
        doc.addPage();
        doc.fontSize(14).text("Chưa có mã OTP.");
      }
      doc.end();
    } catch (error) {
      doc.destroy();
      reject(error);
    }
  });
}
