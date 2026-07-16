"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Instagram, Facebook, Mail, X, Music2 } from "lucide-react";

const WHATSAPP_NUMBER = "212XXXXXXXXX"; // TODO: replace with the real WhatsApp number

const actions = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: MessageCircle,
    color: "#25D366",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/braahiim_10",
    icon: Instagram,
    color: "#E1306C",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://facebook.com/youthinproduction",
    icon: Facebook,
    color: "#1877F2",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://tiktok.com/@youthinproduction",
    icon: Music2,
    color: "#000000",
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:brahimbouhague@gmail.com",
    icon: Mail,
    color: "#FF9130",
  },
];

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <AnimatePresence>
        {open &&
          actions.map((action, i) => (
            <motion.a
              key={action.id}
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 40, scale: 0.7 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.7 }}
              transition={{ delay: i * 0.05, ease: [0.16, 1, 0.3, 1], duration: 0.35 }}
              whileHover={{ scale: 1.08, x: -4 }}
              whileTap={{ scale: 0.92 }}
              className="group flex items-center gap-3"
              aria-label={action.label}
            >
              <span className="rounded-full glass px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest2 text-ink-900 opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:text-white">
                {action.label}
              </span>
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full shadow-lg ring-1 ring-white/40"
                style={{ backgroundColor: action.color }}
              >
                <action.icon size={20} className="text-white" strokeWidth={2} />
              </span>
            </motion.a>
          ))}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open contact menu"
        whileTap={{ scale: 0.9 }}
        className="flex h-14 w-14 items-center justify-center rounded-full glass shadow-xl"
      >
        <motion.div animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.3 }}>
          {open ? (
            <X size={22} className="text-ink-900 dark:text-white" />
          ) : (
            <MessageCircle size={22} className="text-ink-900 dark:text-white" />
          )}
        </motion.div>
      </motion.button>
    </div>
  );
}
