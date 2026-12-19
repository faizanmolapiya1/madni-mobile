import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or Chat on WhatsApp"
      className="fixed bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-40 group flex items-center gap-2 rounded-full bg-[#25D366] text-white p-2.5 sm:px-3.5 sm:py-2.5 shadow-xl hover:bg-[#1ebe5d] hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-35" />
        <MessageCircle className="w-5 h-5 fill-white/15" />
      </span>
      <span className="hidden sm:inline-block text-xs font-bold tracking-tight">
        WhatsApp Order
      </span>
    </a>
  );
};
