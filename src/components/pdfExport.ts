import { jsPDF } from "jspdf"
import NotoFont from "../assets/fonts/NotoSansTelugu-Regular.ttf"

export const exportPDF = (content: string) => {

  const doc = new jsPDF()

  doc.addFileToVFS("NotoSansTelugu.ttf", NotoFont)
  doc.addFont("NotoSansTelugu.ttf", "NotoSansTelugu", "normal")
  doc.setFont("NotoSansTelugu")

  const text = content.replace(/<[^>]+>/g, "")

  doc.text(text, 10, 10)
  doc.save("translated.pdf")
}