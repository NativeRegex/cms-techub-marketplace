import { Outlet } from 'react-router-dom';
import TechBackground from '../../components/TechBackground';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import InstallPWA from '../../components/InstallPWA';
import CookieConsent from '../../components/CookieConsent';
import ChatBot from '../../components/ChatBot';

export default function MainLayout() {
  return (
    <>
      <TechBackground />
      <div className="layout-shell flex flex-col min-h-screen">
        <Navbar />

        {/* Desktop install button — top-right below navbar */}
        <div className="w-full max-w-7xl mx-auto px-6 pt-4 flex justify-end">
          <div className="hidden md:block">
            <InstallPWA variant="ghost" />
          </div>
        </div>

        <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
          <Outlet />
        </main>

        <Footer />
        <ChatBot />
        <CookieConsent />

        {/* Mobile FAB — bottom-right floating */}
        <div className="md:hidden fixed bottom-6 right-6 z-50">
          <InstallPWA variant="primary" />
        </div>
      </div>
    </>
  );
}
