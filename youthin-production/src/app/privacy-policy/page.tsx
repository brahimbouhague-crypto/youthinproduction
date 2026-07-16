import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Youthin Production collects, uses, and protects your information.",
};

const sections = [
  {
    title: "1. Information we collect",
    body: "When you fill out our contact form or book a session, we collect the information you provide directly — your name, email, phone number, and project details. We do not collect payment information through this website.",
  },
  {
    title: "2. How we use your information",
    body: "We use the information you share to respond to inquiries, prepare quotes, plan bookings, and, if you opt in, send occasional updates about new work. We never sell or rent your information to third parties.",
  },
  {
    title: "3. Cookies",
    body: "This site may use essential cookies to remember your theme preference (light or dark mode) and basic analytics cookies to understand how visitors use the site. You can disable cookies in your browser at any time.",
  },
  {
    title: "4. Image and video usage",
    body: "For client sessions, usage rights are agreed in writing before delivery. Portfolio and marketing use of a client's images or footage is only made with prior consent, unless otherwise agreed in the service contract.",
  },
  {
    title: "5. Data retention",
    body: "We retain project files and communication records for as long as needed to deliver the service and meet legal or accounting obligations, after which they are securely archived or deleted on request.",
  },
  {
    title: "6. Your rights",
    body: "You can request access to, correction of, or deletion of your personal data at any time by contacting brahimbouhague@gmail.com.",
  },
  {
    title: "7. Contact",
    body: "Questions about this policy can be sent to brahimbouhague@gmail.com or by using the contact form on this site.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated July 2026. This policy explains how Youthin Production handles your information."
      />
      <section className="bg-paper py-20 dark:bg-ink-950 lg:py-28">
        <div className="mx-auto max-w-3xl space-y-10 px-6 lg:px-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-xl font-semibold">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-500 dark:text-ink-300">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
