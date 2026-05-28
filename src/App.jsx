export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-slate-800 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest text-blue-200 text-sm mb-3">
              Professional Accounting & Bookkeeping Services
            </p>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Helping Businesses Stay Organized & Financially Accurate
            </h1>
            <p className="text-lg text-slate-200 mb-8 leading-relaxed">
              Hi, I’m Fredinell Hosana — an Admin Assistant and Bookkeeping Support professional focused on accurate financial records, organized workflows, and reliable support for growing businesses.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#appointment"
                className="bg-white text-blue-900 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition inline-block"
              >
                Book a Consultation
              </a>
              <a
                href="#services"
                className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-blue-900 transition inline-block"
              >
                View Services
              </a>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6">Why Work With Me?</h2>

            <div className="space-y-4 text-slate-100">
              <div className="bg-white/10 rounded-2xl p-4">
                ✔ Accurate bookkeeping and reconciliation
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                ✔ Organized financial reporting support
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                ✔ Reliable admin and accounting assistance
              </div>
              <div className="bg-white/10 rounded-2xl p-4">
                ✔ Strong communication and multitasking skills
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">Services Offered</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Supporting businesses with accurate bookkeeping, financial organization, and admin assistance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Bookkeeping',
                desc: 'Recording transactions, categorizing expenses, and maintaining organized books.'
              },
              {
                title: 'Bank Reconciliation',
                desc: 'Reviewing and reconciling bank and credit card transactions accurately.'
              },
              {
                title: 'Accounts Payable & Receivable',
                desc: 'Monitoring invoices, payments, and outstanding balances efficiently.'
              },
              {
                title: 'Financial Reports Support',
                desc: 'Preparing and organizing reports for monthly and yearly review.'
              },
              {
                title: 'Administrative Assistance',
                desc: 'Providing organized admin support for day-to-day operations.'
              },
              {
                title: 'Data Management',
                desc: 'Maintaining accurate records and organized financial documentation.'
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-md hover:shadow-2xl transition border border-gray-100"
              >
                <h3 className="text-2xl font-semibold mb-4 text-blue-900">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">Core Skills</h2>
            <p className="text-slate-300 text-lg">
              Combining accounting support with strong administrative capabilities.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              'Bookkeeping',
              'Leadership',
              'Communication',
              'Decision Making',
              'Multi-tasking',
              'Observation',
              'Financial Organization',
              'Accounts Review',
              'Administrative Support'
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-white/10 border border-white/10 rounded-2xl p-5 text-center font-medium hover:bg-white/20 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">Work Experience</h2>
            <p className="text-gray-600 text-lg">
              Experience in Accounting, Administrative support, Customer service, and Operations.
            </p>
          </div>

          <div className="space-y-8">
            {[
  {
    company: 'Jitasa',
    desc: 'Provided accounting and bookkeeping support for clients, including financial records processing and reconciliations with accuracy and timeliness.'
  },
  {
    company: 'Wells Fargo Philippines',
    desc: 'Handled credit and retail collections by contacting customers, negotiating payment arrangements, and managing overdue accounts while ensuring compliance and maintaining professional customer service.'
  },
  {
    company: 'ReadyMaid Cleaning Services',
    desc: 'Managed social media postings, handled accounts receivable coding, and provided basic bookkeeping support to assist in daily business operations.'
  },
  {
    company: 'Support Services Group',
    desc: 'Worked as a customer service representative and later promoted to team leader, overseeing team performance and ensuring consistent service quality and customer satisfaction.'
  }
].map((job, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-lg transition"
              >
                <h3 className="text-2xl font-semibold text-blue-900 mb-2">
                  {job.company}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {job.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">
            Need Reliable Bookkeeping Support?
          </h2>
          <p className="text-lg text-blue-100 mb-8 leading-relaxed">
            Let’s work together to keep your finances organized, accurate, and stress-free.
          </p>

          <div className="bg-white text-gray-900 rounded-3xl p-8 shadow-2xl inline-block">
            <p className="font-semibold text-lg mb-2">FREDINELL HOSANA</p>
            <p className="mb-2">"An Asset on your Business Demand"</p>
<p className="text-blue-900 font-medium mb-2">
  <a
    href="https://drive.google.com/file/d/14-VZEgErvuh_AzLwATpuLBCgMgCty9QS/view?usp=drive_link"
    target="_blank"
    rel="noopener noreferrer"
    className="underline hover:text-blue-700 transition"
  >
    QuickBooks Online Certified (QBO)
  </a>
</p>

            <p className="text-blue-900 font-medium">hosanahell@gmail.com</p>
            <div className="mt-4 flex justify-center gap-4 flex-wrap">
              <a
                
                href="mailto:hosanahell@gmail.com"
                className="bg-blue-900 text-white px-5 py-2 rounded-xl hover:bg-blue-800 transition"
              >
                Email or Schedule an Appointment below
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section id="appointment" className="py-20 px-6 bg-gray-100">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-10">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold mb-4 text-blue-900">
              Schedule an Appointment
            </h2>
            <p className="text-gray-600 text-lg">
              Fill out the form below and I’ll get back to you as soon as possible.
            </p>
          </div>

          <form
            action="https://formspree.io/f/xwvzajre"
            method="POST"
            className="grid md:grid-cols-2 gap-6"
          >
            <input
              type="text"
              placeholder="Full Name"
              className="border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-900"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-900"
            />

            <select
              name="service"
              className="border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-900"
            >
              <option>Select Service</option>
              <option>Bookkeeping</option>
              <option>Bank Reconciliation</option>
              <option>Accounts Payable & Receivable</option>
              <option>Financial Reports Support</option>
              <option>Administrative Assistance</option>
            </select>

            <input
              type="date"
              name="appointment_date"
              min={new Date().toISOString().split('T')[0]}
              className="border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-900"
            />

            <select
              name="appointment_time"
              className="border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-900"
            >
              <option>Select Preferred Time (CST)</option>
              <option>08:00 AM CST</option>
              <option>09:00 AM CST</option>
              <option>10:00 AM CST</option>
              <option>11:00 AM CST</option>
              <option>01:00 PM CST</option>
              <option>02:00 PM CST</option>
              <option>03:00 PM CST</option>
              <option>04:00 PM CST</option>
            </select>

            <input
              type="hidden"
              name="_subject"
              value="New Accounting Appointment Request"
            />

            <input
              type="hidden"
              name="_next"
              value="https://yourwebsite.com/thank-you"
            />

            

            <div className="md:col-span-2 bg-blue-50 border border-blue-100 rounded-2xl p-5 text-sm text-gray-700">
              <p className="font-semibold text-blue-900 mb-2">
                Appointment Process
              </p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Choose your preferred service and schedule.</li>
                <li>Your request will be sent directly to Fredinell Hosana.</li>
                <li>You will receive confirmation through email once approved.</li>
                <li>Appointments are scheduled based on CST business hours.</li>
              </ul>
            </div>

            <textarea
              placeholder="Tell me about your bookkeeping or accounting needs"
              rows="5"
              className="md:col-span-2 border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-900"
            ></textarea>

            <button
              type="submit"
              onClick={() => alert('Appointment request submitted successfully! Please wait for confirmation via email.')}
              className="md:col-span-2 bg-blue-900 text-white py-4 rounded-2xl font-semibold hover:bg-blue-800 transition"
            >
              Submit Appointment Request
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 text-center text-sm">
        © 2026 Fredinell Hosana • Accounting & Bookkeeping Services
      </footer>
    </div>
  )
}
