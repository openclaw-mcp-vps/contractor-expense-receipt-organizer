export default function Page() {
  const features = [
    { icon: '📷', text: 'OCR receipt scanning via Tesseract.js' },
    { icon: '🗂️', text: 'AI-powered expense categorization' },
    { icon: '🚗', text: 'Mileage tracker with IRS rate calculation' },
    { icon: '📊', text: 'Tax-ready PDF report generation' },
    { icon: '☁️', text: 'Secure cloud storage with Supabase' },
    { icon: '🔒', text: 'End-to-end encrypted receipt vault' },
  ]

  const faqs = [
    {
      q: 'What types of receipts can I upload?',
      a: 'You can upload JPG, PNG, or PDF receipts. Our OCR engine extracts vendor, date, and amount automatically.'
    },
    {
      q: 'How does mileage tracking work?',
      a: 'Log trips manually or import from your calendar. We apply the current IRS standard mileage rate and include it in your deduction report.'
    },
    {
      q: 'Can I export reports for my accountant?',
      a: 'Yes. Generate a clean PDF or CSV summary of all categorized expenses and mileage, ready to hand off at tax time.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Contractors &amp; Gig Workers
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stop Losing Money on<br />
          <span className="text-[#58a6ff]">Missed Tax Deductions</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Scan receipts, track mileage, and generate IRS-ready reports in minutes.
          Built for independent contractors who want every deduction they deserve.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200"
        >
          Start Organizing — $12/mo
        </a>
        <p className="mt-3 text-sm text-[#6e7681]">Cancel anytime. No setup fees.</p>

        {/* Feature grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {features.map((f) => (
            <div key={f.text} className="flex items-start gap-3 bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <span className="text-2xl">{f.icon}</span>
              <span className="text-sm text-[#c9d1d9]">{f.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-xs font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$12<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-sm text-[#6e7681] mb-6">Everything you need at tax time</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {['Unlimited receipt uploads', 'OCR + AI categorization', 'Mileage log & IRS rate calc', 'PDF & CSV export', 'Secure cloud vault', 'Priority email support'].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{faq.q}</p>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-8">
        &copy; {new Date().getFullYear()} ReceiptOrganizer. All rights reserved.
      </footer>
    </main>
  )
}
