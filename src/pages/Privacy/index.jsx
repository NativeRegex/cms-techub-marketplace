export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1>Privacy Policy</h1>
      <p className="text-[#8B98A5] mb-8">Last updated: {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</p>

      <div className="space-y-6 text-[#8B98A5]">
        <section>
          <h2>What We Collect</h2>
          <p>When you submit a booking or contact form, we collect your name, email, phone number, and description of the service you need. We do not collect any other personal data.</p>
        </section>
        <section>
          <h2>How We Use It</h2>
          <p>Your data is used only to contact you about the service you requested. We do not sell, share, or distribute your information to third parties.</p>
        </section>
        <section>
          <h2>Cookies</h2>
          <p>This site uses essential cookies only — for authentication (if you log in) and to remember your install preferences. No tracking or advertising cookies are used.</p>
        </section>
        <section>
          <h2>Your Rights</h2>
          <p>You can request deletion of your data at any time by emailing masindecalistus411@gmail.com. We will remove your data within 7 days.</p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>For privacy questions: masindecalistus411@gmail.com</p>
        </section>
      </div>
    </div>
  );
}
