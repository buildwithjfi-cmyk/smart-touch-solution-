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
      {/* Keeps the end of the footer clear of the sticky Call/WhatsApp bar on phones */}
      <div className="lg:hidden h-[calc(4rem+env(safe-area-inset-bottom))] bg-[#EBEBEB]" aria-hidden="true" />
      <FloatingContactButtons />
    </>
  );
}
