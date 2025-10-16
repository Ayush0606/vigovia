import html2pdf from 'html2pdf.js'

export default function generatePdfFromElement(element, filename = 'itinerary.pdf') {
  if (!element) return alert('Nothing to generate')

  const opt = {
    margin:       10,
    filename:     filename,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2 },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  }

  html2pdf().set(opt).from(element).save()
}
