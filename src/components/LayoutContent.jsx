"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingContactButtons from '@/components/FloatingContactButtons';

export default function LayoutContent({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
      {/* Lets the end of the footer scroll clear of the floating Call/WhatsApp buttons on phones */}
      <div className="lg:hidden h-[calc(7.5rem+env(safe-area-inset-bottom))] bg-[#EBEBEB]" aria-hidden="true" />
      <FloatingContactButtons />
    </>
  );
}
