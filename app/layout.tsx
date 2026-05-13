import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ReceiptOrganizer – Contractor Expense & Tax Deduction Tracker',
  description: 'Scan receipts, track mileage, categorize expenses, and generate tax-ready reports. Built for independent contractors and gig workers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="37cb3e89-2986-4398-8b25-c94aca8e9e98"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
