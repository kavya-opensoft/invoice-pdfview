import { useState } from 'react'
import { pdf, Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer'
import './App.css'

interface InvoiceItem {
  slNo: number
  description: string
  unit: string
  rate: number
  total: number
}

interface InvoiceData {
  company: {
    name: string
    address: string
    gstNumber: string
    logo?: string
  }
  invoice: {
    number: string
    date: string
  }
  customer: {
    name: string
    address: string
  }
  items: InvoiceItem[]
  gstAmount: number
  grandTotal: number
  signatureImage?: string
}

const sampleData: InvoiceData = {
  company: {
    name: 'Your Company Name',
    address: 'Your Business Address, City, Country, Postal',
    gstNumber: 'GSTIN: 27ABCDE1234F1Z5',
  },
  invoice: {
    number: 'INV-0000001',
    date: '12/31/2024',
  },
  customer: {
    name: 'Customer Company Name',
    address: 'Customer Address, City, Country, Postal',
  },
  items: [
    { slNo: 1, description: 'Product/Service Description 1', unit: '1', rate: 1000, total: 1000 },
    { slNo: 2, description: 'Product/Service Description 2', unit: '2', rate: 500, total: 1000 },
    { slNo: 3, description: 'Product/Service Description 3', unit: '1', rate: 1500, total: 1500 },
  ],
  gstAmount: 525,
  grandTotal: 4025,
  signatureImage: '/vite.svg', // Signature image path (public assets in Vite are served from root)
}

// PDF Styles
const pdfStyles = StyleSheet.create({
  page: {
    padding: 0,
    fontFamily: 'Helvetica',
    fontSize: 10,
  },
  container: {
    padding: '20px',
    width: '100%',
  },
  header: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    padding: '20px 24px',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 0,
  },
  headerLeft: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '16px',
  },
  headerRight: {
    textAlign: 'right',
  },
  headerTitle: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerCompany: {
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '3px',
  },
  headerText: {
    fontSize: '10px',
    opacity: 0.9,
    marginBottom: '1px',
  },
  divider: {
    height: '2px',
    backgroundColor: '#d1d5db',
    width: '100%',
    marginBottom: 0,
  },
  billingSection: {
    padding: '16px 24px',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  billingLeft: {
    width: '48%',
  },
  billingRight: {
    width: '48%',
    textAlign: 'right',
  },
  billingLabel: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#4b5563',
    marginBottom: '3px',
  },
  billingValue: {
    fontSize: '12px',
    color: '#111827',
    marginBottom: '6px',
  },
  table: {
    margin: '0 24px 12px',
    width: 'auto',
  },
  tableHeader: {
    backgroundColor: '#f3f4f6',
    display: 'flex',
    flexDirection: 'row',
    borderBottom: '2px solid #d1d5db',
    padding: '8px 12px',
  },
  tableRow: {
    display: 'flex',
    flexDirection: 'row',
    borderBottom: '1px solid #e5e7eb',
    padding: '8px 12px',
  },
  tableCell: {
    fontSize: '11px',
    color: '#111827',
  },
  tableCellRight: {
    textAlign: 'right',
  },
  tableCellBold: {
    fontWeight: '600',
  },
  colSlNo: { flex: 1 },
  colDesc: { flex: 4 },
  colUnit: { flex: 1.5 },
  colRate: { flex: 1.5 },
  colTotal: { flex: 2 },
  summary: {
   
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
  },
  summaryBox: {
    width: '280px',
    padding: '12px',
    marginLeft: 'auto',
    marginRight: '20px',
  },
  summaryRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  summaryLabel: {
    fontSize: '12px',
    fontWeight: '500',
    color: '#374151',
  },
  summaryValue: {
    fontSize: '12px',
    color: '#374151',
    textAlign: 'right',
    paddingRight: '0px',
  },
  summaryDivider: {
    borderTop: '2px solid #d1d5db',
    marginTop: '6px',
    marginBottom: '6px',
  },
  grandTotal: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'right',
    paddingRight: '0px',
  },
  signatureSection: {
    marginTop: '20%',
    padding: '0 24px',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
  },
  signatureBox: {
    width: '200px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signatureLine: {
    width: '100%',
    height: '1px',
    backgroundColor: '#111827',
    marginBottom: '12px',
  },
  signatureText: {
    fontSize: '11px',
    color: '#374151',
    textAlign: 'center',
  },
  signatureImage: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
})

// PDF Document Component
const InvoicePDF = ({ data }: { data: InvoiceData }) => {
  const subtotal = data.items.reduce((sum, item) => sum + item.total, 0)

  // Use signature image directly (should be base64 or URL after conversion)
  const signatureImageSrc = data.signatureImage || undefined
  
  // Debug logging (will show in console when PDF is generated)
  if (signatureImageSrc) {
    console.log('PDF Component - signatureImageSrc exists:', signatureImageSrc.substring(0, 50))
  } else {
    console.log('PDF Component - signatureImageSrc is missing')
  }

  return (
    <Document>
      <Page size="A4" style={pdfStyles.page}>
        <View style={pdfStyles.container}>
          {/* Header */}
          <View style={pdfStyles.header}>
            <View style={pdfStyles.headerLeft}>
              <Text style={pdfStyles.headerTitle}>Invoice</Text>
            </View>
            <View style={pdfStyles.headerRight}>
              <Text style={pdfStyles.headerCompany}>{data.company.name}</Text>
              <Text style={pdfStyles.headerText}>{data.company.address}</Text>
              <Text style={pdfStyles.headerText}>{data.company.gstNumber}</Text>
            </View>
          </View>

          {/* Divider */}
          <View style={pdfStyles.divider} />

          {/* Billing Section */}
          <View style={pdfStyles.billingSection}>
            <View style={pdfStyles.billingLeft}>
              <Text style={pdfStyles.billingLabel}>Invoice Date:</Text>
              <Text style={pdfStyles.billingValue}>{data.invoice.date}</Text>
              <Text style={pdfStyles.billingLabel}>Invoice Number:</Text>
              <Text style={pdfStyles.billingValue}>{data.invoice.number}</Text>
            </View>
            <View style={pdfStyles.billingRight}>
              <Text style={pdfStyles.billingLabel}>Customer Name:</Text>
              <Text style={pdfStyles.billingValue}>{data.customer.name}</Text>
              <Text style={pdfStyles.billingLabel}>Customer Address:</Text>
              <Text style={pdfStyles.billingValue}>{data.customer.address}</Text>
            </View>
          </View>

          {/* Items Table */}
          <View style={pdfStyles.table}>
            {/* Table Header */}
            <View style={pdfStyles.tableHeader}>
              <Text style={[pdfStyles.tableCell, pdfStyles.colSlNo, pdfStyles.tableCellBold]}>Sl. No.</Text>
              <Text style={[pdfStyles.tableCell, pdfStyles.colDesc, pdfStyles.tableCellBold]}>Description</Text>
              <Text style={[pdfStyles.tableCell, pdfStyles.colUnit, pdfStyles.tableCellRight, pdfStyles.tableCellBold]}>Unit</Text>
              <Text style={[pdfStyles.tableCell, pdfStyles.colRate, pdfStyles.tableCellRight, pdfStyles.tableCellBold]}>Rate</Text>
              <Text style={[pdfStyles.tableCell, pdfStyles.colTotal, pdfStyles.tableCellRight, pdfStyles.tableCellBold]}>Total</Text>
            </View>
            {/* Table Rows */}
            {data.items.map((item) => (
              <View key={item.slNo} style={pdfStyles.tableRow}>
                <Text style={[pdfStyles.tableCell, pdfStyles.colSlNo]}>{item.slNo}</Text>
                <Text style={[pdfStyles.tableCell, pdfStyles.colDesc]}>{item.description}</Text>
                <Text style={[pdfStyles.tableCell, pdfStyles.colUnit, pdfStyles.tableCellRight]}>{item.unit}</Text>
                <Text style={[pdfStyles.tableCell, pdfStyles.colRate, pdfStyles.tableCellRight]}>${item.rate.toFixed(2)}</Text>
                <Text style={[pdfStyles.tableCell, pdfStyles.colTotal, pdfStyles.tableCellRight]}>{item.total.toFixed(2)}</Text>
              </View>
            ))}
          </View>

          {/* Summary Section */}
          <View style={pdfStyles.summary}>
            <View style={pdfStyles.summaryBox}>
              <View style={pdfStyles.summaryRow}>
                <Text style={pdfStyles.summaryLabel}>Subtotal:</Text>
                <Text style={pdfStyles.summaryValue}>${subtotal.toFixed(2)}</Text>
              </View>
              <View style={pdfStyles.summaryRow}>
                <Text style={pdfStyles.summaryLabel}>GST Amount:</Text>
                <Text style={pdfStyles.summaryValue}>${data.gstAmount.toFixed(2)}</Text>
              </View>
              <View style={pdfStyles.summaryDivider} />
              <View style={pdfStyles.summaryRow}>
                <Text style={pdfStyles.grandTotal}>Grand Total:</Text>
                <Text style={pdfStyles.grandTotal}>${data.grandTotal.toFixed(2)}</Text>
              </View>
            </View>
          </View>

          {/* Authorized Sign Section */}
          <View style={pdfStyles.signatureSection}>
            <View style={pdfStyles.signatureBox}>
              {signatureImageSrc && signatureImageSrc.trim() !== '' ? (
                <Image 
                  src={signatureImageSrc} 
                  style={pdfStyles.signatureImage}
                />
              ) : (
                <View style={pdfStyles.signatureLine} />
              )}
              <Text style={pdfStyles.signatureText}>Authorized Sign</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  )
}

function App() {
  const { company, invoice, customer, items, gstAmount, grandTotal } = sampleData
  const [isGenerating, setIsGenerating] = useState(false)

  const subtotal = items.reduce((sum, item) => sum + item.total, 0)

  const handlePrint = async () => {
    setIsGenerating(true)

    try {
      // Convert signature image to PNG base64 (SVG not supported by @react-pdf/renderer)
      let pdfData = { ...sampleData }
      if (sampleData.signatureImage && !sampleData.signatureImage.startsWith('data:image/png') && !sampleData.signatureImage.startsWith('data:image/jpeg')) {
        try {
          // Fetch the image
          const imageUrl = sampleData.signatureImage.startsWith('/') 
            ? `${window.location.origin}${sampleData.signatureImage}`
            : sampleData.signatureImage
          
          // Convert SVG/other formats to PNG using canvas
          const img = new window.Image()
          img.crossOrigin = 'anonymous'
          
          const pngBase64 = await new Promise<string>((resolve, reject) => {
            img.onload = () => {
              try {
                // Use higher resolution for better PDF quality (2x scale)
                const scale = 2
                const canvas = document.createElement('canvas')
                canvas.width = (img.naturalWidth || 200) * scale
                canvas.height = (img.naturalHeight || 100) * scale
                const ctx = canvas.getContext('2d')
                if (!ctx) {
                  reject(new Error('Failed to get canvas context'))
                  return
                }
                // Enable image smoothing for better quality
                ctx.imageSmoothingEnabled = true
                ctx.imageSmoothingQuality = 'high'
                // Scale and draw the image
                ctx.scale(scale, scale)
                ctx.drawImage(img, 0, 0)
                // Convert to PNG with high quality
                const pngDataUrl = canvas.toDataURL('image/png', 1.0)
                resolve(pngDataUrl)
              } catch (error) {
                reject(error)
              }
            }
            img.onerror = () => reject(new Error('Failed to load image'))
            img.src = imageUrl
          })
          
          pdfData = { ...sampleData, signatureImage: pngBase64 }
          console.log('Signature image converted to PNG base64 successfully')
        } catch (error) {
          console.error('Failed to convert signature image to PNG:', error)
          // Remove signature image if conversion fails
          pdfData = { ...sampleData, signatureImage: '' }
        }
      } else if (sampleData.signatureImage?.startsWith('data:image/svg')) {
        // Convert SVG data URL to PNG
        try {
          const img = new window.Image()
          img.crossOrigin = 'anonymous'
          
          const pngBase64 = await new Promise<string>((resolve, reject) => {
            img.onload = () => {
              try {
                // Use higher resolution for better PDF quality (2x scale)
                const scale = 2
                const canvas = document.createElement('canvas')
                canvas.width = (img.naturalWidth || 200) * scale
                canvas.height = (img.naturalHeight || 100) * scale
                const ctx = canvas.getContext('2d')
                if (!ctx) {
                  reject(new Error('Failed to get canvas context'))
                  return
                }
                // Enable image smoothing for better quality
                ctx.imageSmoothingEnabled = true
                ctx.imageSmoothingQuality = 'high'
                // Scale and draw the image
                ctx.scale(scale, scale)
                ctx.drawImage(img, 0, 0)
                // Convert to PNG with high quality
                const pngDataUrl = canvas.toDataURL('image/png', 1.0)
                resolve(pngDataUrl)
              } catch (error) {
                reject(error)
              }
            }
            img.onerror = () => reject(new Error('Failed to load SVG image'))
            img.src = sampleData.signatureImage || ''
          })
          
          pdfData = { ...sampleData, signatureImage: pngBase64 }
          console.log('SVG signature image converted to PNG base64 successfully')
        } catch (error) {
          console.error('Failed to convert SVG signature image to PNG:', error)
          pdfData = { ...sampleData, signatureImage: '' }
        }
      } else {
        console.log('Signature image already in correct format (PNG/JPEG)')
      }

      console.log('PDF data signatureImage:', pdfData.signatureImage ? 'Present' : 'Missing')

      // Generate PDF using @react-pdf/renderer
      const invoiceDoc = <InvoicePDF data={pdfData} />
      const asPdf = pdf(invoiceDoc)
      
      // Generate blob and download
      const blob = await asPdf.toBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `Invoice-${invoice.number}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      setIsGenerating(false)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert(`Error generating PDF: ${error instanceof Error ? error.message : 'Unknown error'}`)
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg">
        {/* Print Button */}
        <div className="print-button-container flex justify-end p-4 print:hidden">
          <button
            onClick={handlePrint}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="font-medium">Generating PDF...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                <span className="font-medium">Print</span>
              </>
            )}
          </button>
        </div>
        {/* Header Section */}
        <div className="bg-blue-600 text-white px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold">Invoice</h1>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xl font-semibold">{company.name}</div>
              <div className="text-sm mt-1 opacity-90">{company.address}</div>
              <div className="text-sm mt-1 opacity-90">{company.gstNumber}</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-gray-300"></div>

        {/* Billing Section */}
        <div className="px-8 py-6 grid grid-cols-2 gap-8">
          <div>
            <div className="space-y-2">
              <div>
                <span className="text-sm font-semibold text-gray-600">Invoice Date:</span>
                <span className="ml-2 text-gray-900">{invoice.date}</span>
              </div>
              <div>
                <span className="text-sm font-semibold text-gray-600">Invoice Number:</span>
                <span className="ml-2 text-gray-900">{invoice.number}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="space-y-2">
              <div>
                <span className="text-sm font-semibold text-gray-600">Customer Name:</span>
                <div className="text-gray-900 font-medium mt-1">{customer.name}</div>
              </div>
              <div>
                <span className="text-sm font-semibold text-gray-600">Customer Address:</span>
                <div className="text-gray-900 mt-1">{customer.address}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="px-8 pb-6">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Sl. No.</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Unit</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Rate</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.slNo} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{item.slNo}</td>
                  <td className="py-3 px-4 text-gray-900">{item.description}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{item.unit}</td>
                  <td className="py-3 px-4 text-right text-gray-900">${item.rate.toFixed(2)}</td>
                  <td className="py-3 px-4 text-right text-gray-900 font-medium">${item.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary Section */}
        <div className="px-8 pb-8">
          <div className="flex justify-end">
            <div className="w-80">
              <div className="bg-gray-50 p-4 space-y-2">
                <div className="flex justify-between text-gray-700">
                  <span className="font-medium">Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span className="font-medium">GST Amount:</span>
                  <span>${gstAmount.toFixed(2)}</span>
                </div>
                <div className="border-t-2 border-gray-300 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Grand Total:</span>
                    <span className="text-lg font-bold text-gray-900">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Authorized Sign Section */}
        <div className="px-8 pb-8 mt-20">
          <div className="flex justify-end">
            <div className="w-48">
              {sampleData.signatureImage ? (
                <img 
                  src={sampleData.signatureImage} 
                  alt="Signature" 
                  className="w-full h-16 object-contain mb-2"
                />
              ) : (
                <div className="border-t border-gray-900 mb-2"></div>
              )}
              <p className="text-sm text-gray-600 text-center">Authorized Sign</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

