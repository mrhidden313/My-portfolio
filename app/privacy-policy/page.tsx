import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, PERSON_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Privacy Policy | FKTECH",
  "Read how the FKTECH portfolio handles contact-form details, browser theme preferences, third-party links, and privacy requests.",
  "/privacy-policy",
);

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      summary="This policy explains what information is handled when you browse FKTECH or send a message through the contact form."
    >
      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">Information you provide</h2>
        <p>
          If you use the contact form, it asks for your name, email address, subject, and message. The form sends those details through EmailJS so {PERSON_NAME} can receive and respond to your enquiry. Please avoid including sensitive information that is not needed for the conversation.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">How the information is used</h2>
        <p>
          Contact details are used to reply to you and keep track of the related project or work conversation. They are not used by this portfolio for advertising or sold for marketing. EmailJS processes the form submission to deliver the message and may handle request history under its own settings and policies. Read the <a className="font-semibold text-[#16a34a] underline underline-offset-4 dark:text-[#22c55e]" href="https://www.emailjs.com/legal/privacy-policy/" target="_blank" rel="noreferrer">EmailJS Privacy Policy</a> for details about its processing.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">Browser storage and analytics</h2>
        <p>
          The site may save your light or dark theme choice in your browser&apos;s local storage so it can remember your display preference. This site does not currently use analytics or advertising pixels. Your browser and the site&apos;s hosting infrastructure may process standard technical request information to load and secure the site.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">External websites</h2>
        <p>
          Portfolio and contact links may take you to other services, including live project websites, WhatsApp, GitHub, or EmailJS. Those services handle information under their own privacy notices. Review their terms before sharing information with them.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">Retention and your requests</h2>
        <p>
          Messages are kept for as long as needed to respond and manage the related correspondence. EmailJS may retain service logs or message history according to its account settings and retention policy. To ask about, correct, or request deletion of a message sent to {PERSON_NAME}, email <a className="font-semibold text-[#16a34a] underline underline-offset-4 dark:text-[#22c55e]" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">Changes to this policy</h2>
        <p>
          This notice may be updated when the site or its data handling changes. The date at the top shows when it was last revised.
        </p>
      </section>
    </LegalPageShell>
  );
}

