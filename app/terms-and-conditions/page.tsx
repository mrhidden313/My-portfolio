import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";
import { pageMetadata } from "@/lib/seo";
import { PERSON_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Terms and Conditions | FKTECH",
  `Terms for using the FKTECH portfolio, viewing project work, following external links, and contacting ${PERSON_NAME} about services.`,
  "/terms-and-conditions",
);

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      title="Terms & Conditions"
      summary="These terms cover your use of the FKTECH portfolio website and the information published on it."
    >
      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">Using this website</h2>
        <p>
          You may browse this site for personal and professional information, review the showcased work, and contact {PERSON_NAME} about a project. Do not misuse the site, attempt to disrupt its operation, or use its contact form to send unlawful, harmful, or unsolicited material.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">Portfolio material and project work</h2>
        <p>
          Unless stated otherwise, the written content and presentation of this portfolio belong to {PERSON_NAME}. Project names, logos, product imagery, and other client or third-party materials remain the property of their respective owners. A project appearing here does not transfer ownership or grant permission to reuse its assets. Ask the relevant rights holder before copying or republishing material.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">External links</h2>
        <p>
          This site links to third-party websites and services, including live projects, GitHub, WhatsApp, and EmailJS. Those sites are operated independently. Their availability, content, privacy practices, and terms are their own responsibility; follow their policies when you visit them.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">Information and availability</h2>
        <p>
          The portfolio is provided for general information and may change as projects and services evolve. Reasonable care is taken to keep details current, but the site is provided as available and without a guarantee that every page, link, or third-party project will remain uninterrupted or error-free.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">Separate project agreements</h2>
        <p>
          These website terms do not set the scope, price, delivery dates, support, or ownership terms for freelance or client work. Any engagement with {PERSON_NAME} will be governed by the separate proposal or agreement made for that project.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-black text-black dark:text-white">Updates and contact</h2>
        <p>
          These terms may be revised as the site changes. Continued browsing after an update means you are using the current version of this notice. For questions, use the <a className="font-semibold text-[#16a34a] underline underline-offset-4 dark:text-[#22c55e]" href="/contact">contact page</a>.
        </p>
      </section>
    </LegalPageShell>
  );
}

