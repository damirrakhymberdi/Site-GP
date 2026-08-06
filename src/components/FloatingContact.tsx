import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

function digitsOnly(value: string) {
  return value.replace(/[^\d]/g, '');
}

export function FloatingContact({
  phone,
  whatsapp: whatsappProp,
  whatsappLabel = 'WhatsApp',
  phoneLabel = 'Call',
}: {
  phone?: string;
  whatsapp?: string;
  whatsappLabel?: string;
  phoneLabel?: string;
}) {
  const whatsapp = whatsappProp || phone;

  if (!phone && !whatsapp) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6"
    >
      {whatsapp && (
        <a
          href={`https://wa.me/${digitsOnly(whatsapp)}`}
          target="_blank"
          rel="noreferrer"
          aria-label={whatsappLabel}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gp-green text-white shadow-premium transition hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-6.99A9.82 9.82 0 0 0 12.04 2Zm0 18.07h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.4c0-4.55 3.7-8.25 8.26-8.25 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.42 5.84c0 4.55-3.71 8.25-8.26 8.25Zm4.52-6.19c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.4 1.01 2.57.12.17 1.76 2.69 4.27 3.77.6.26 1.06.41 1.43.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29Z" />
          </svg>
        </a>
      )}
      {phone && (
        <a
          href={`tel:${digitsOnly(phone)}`}
          aria-label={phoneLabel}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gp-blue text-white shadow-premium transition hover:scale-105"
        >
          <Phone className="h-6 w-6" />
        </a>
      )}
    </motion.div>
  );
}
