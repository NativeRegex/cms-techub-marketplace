import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('cms_cookies_accepted');
    if (!accepted) {
      setTimeout(() => setVisible(true), 1500);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cms_cookies_accepted', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50">
      <div className="card-glass p-4 shadow-2xl">
        <p className="text-sm text-[#8B98A5] mb-3">
          We use essential cookies only — no tracking. By continuing, you agree to our{' '}
          <a href="/privacy" className="text-[#00F0C8] underline">Privacy Policy</a>.
        </p>
        <button
          onClick={accept}
          className="w-full px-4 py-2 bg-[#00F0C8] text-[#050810] font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-[#00A88C] transition"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
