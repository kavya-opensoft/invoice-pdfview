# Invoice PDF Generator

A modern, professional invoice generator built with React and TypeScript that allows you to create, view, and download invoices as high-quality PDFs.

## Features

### Invoice Layout
- **Professional Header**: Blue header section with company logo, name, address, and GST number
- **Invoice Details**: Invoice date and invoice number displayed on the left
- **Customer Information**: Customer name and address displayed on the right
- **Items Table**: Comprehensive table with columns:
  - Sl. No. (Serial Number)
  - Description
  - Unit
  - Rate
  - Total
- **Summary Section**: Right-aligned summary showing:
  - Subtotal
  - GST Amount
  - Grand Total (highlighted)
- **Authorized Signature**: Signature image with "Authorized Sign" text at the bottom

### PDF Generation
- **High-Quality PDF Export**: Generate clean, professional PDFs without browser print headers/footers
- **Color Preservation**: All colors (blue header, gray sections) are preserved in the PDF
- **Image Support**: Signature images are automatically converted to high-resolution PNG format
- **Optimized Layout**: Content is properly scaled to fit A4 pages
- **No Browser Headers**: Clean PDF output without date/time/server information

## Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Modern styling
- **@react-pdf/renderer** - PDF generation library

## Installation

1. Clone the repository or navigate to the project directory:
```bash
cd invoice
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in terminal).

### Building

Build for production:
```bash
npm run build
```

### Preview Production Build

Preview the production build:
```bash
npm run preview
```

## How to Use

1. **View Invoice**: The invoice is displayed on the screen with all details
2. **Generate PDF**: Click the "Print" button at the top-right of the invoice card
3. **Download**: The PDF will automatically download with the filename `Invoice-{invoice-number}.pdf`

## Customization

### Update Invoice Data

Edit the `sampleData` object in `src/App.tsx` to customize:



### Adding Signature Image

1. Place your signature image in the `public` folder
2. Update `signatureImage` in `sampleData` with the path (e.g., `/signature.png`)
3. Supported formats: PNG, JPEG, SVG (SVG will be automatically converted to PNG for PDF)

### Styling

- **Web View**: Styled with Tailwind CSS classes
- **PDF Styles**: Defined in `pdfStyles` StyleSheet object using @react-pdf/renderer styles

## Project Structure

```
invoice/
├── src/
│   ├── App.tsx          # Main application component with invoice layout and PDF generation
│   ├── App.css          # Global styles and print media queries
│   ├── index.css        # Base styles
│   └── main.tsx         # Application entry point
├── public/              # Static assets (signature images, etc.)
├── package.json         # Dependencies and scripts
└── vite.config.ts       # Vite configuration
```

## Key Features Explained

### PDF Generation Process

1. **Image Conversion**: Signature images (SVG or other formats) are automatically converted to high-resolution PNG format
2. **Base64 Encoding**: Images are converted to base64 for embedding in PDF
3. **Quality Optimization**: Images are rendered at 2x resolution for better clarity
4. **PDF Creation**: Uses @react-pdf/renderer to generate clean PDFs without browser headers

### Responsive Design

The invoice is designed to be:
- Clean and professional
- Properly formatted for A4 printing
- Color-preserved for color printing
- Optimized for both screen viewing and PDF export

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This project is private and proprietary.

## Notes

- The PDF generation uses @react-pdf/renderer which doesn't support SVG images directly, so SVG images are automatically converted to PNG
- All colors are preserved in the PDF for color printing
- The PDF is generated client-side, so no server is required
- The invoice layout is optimized for A4 paper size

