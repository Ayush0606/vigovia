# Vigovia Itinerary

This is a small React + Vite app that generates a PDF itinerary from user input. It uses Tailwind CSS for styling and html2pdf.js for PDF generation.

Getting started (Windows PowerShell):

1. Install dependencies

```powershell
npm install
```

2. Start dev server

```powershell
npm run dev
```

3. Open the app in your browser (Vite prints the local URL).

How it works

- Fill the form on the left. Add/remove days and activities.
- Click "Get Itinerary" to generate a PDF from the preview.

Notes and next steps

- The layout aims to closely match the Figma reference (header, day blocks, typography, spacing). For pixel-perfect fidelity you'll want the exact fonts, colors, and spacing values from Figma and exported assets.
- No backend required.
