import { useEffect, useState } from 'react';

export default function InstallPWA({ variant = 'ghost' }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const handleInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  if (isInstalled) return null;
  if (!deferredPrompt) return null;

  const styles = {
    primary:
      'px-5 py-2.5 bg-[#00F0C8] text-[#050810] font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-[#00A88C] transition',
    ghost:
      'px-4 py-2 border border-[#00F0C8] text-[#00F0C8] text-sm uppercase tracking-wider rounded-lg hover:bg-[#00F0C8] hover:text-[#050810] transition',
  };

  return (
    <button onClick={handleInstall} className={styles[variant]} aria-label="Install CMS Techub app">
      ⬇ Install App
    </button>
  );
}
