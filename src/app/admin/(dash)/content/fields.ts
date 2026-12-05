import type { SettingsKey } from "@/lib/content-defaults";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "image" | "email" | "url" | "tel" | "select";
  rows?: number;
  help?: string;
  options?: string[];
  full?: boolean;
};

export const SECTIONS: { key: SettingsKey; label: string; description: string; fields: FieldDef[] }[] = [
  {
    key: "site",
    label: "General",
    description: "Organization name, logo, contact details and social links shown in the header and footer.",
    fields: [
      { name: "name", label: "Organization name", full: true },
      { name: "shortName", label: "Short name (mobile header)" },
      { name: "tagline", label: "Tagline" },
      { name: "logo", label: "Logo", type: "image", full: true },
      { name: "email", label: "Contact email", type: "email" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "address", label: "Mailing address", type: "textarea", rows: 3, full: true },
      { name: "footerText", label: "Footer description", type: "textarea", rows: 3, full: true },
      { name: "facebook", label: "Facebook URL", type: "url" },
      { name: "instagram", label: "Instagram URL", type: "url" },
      { name: "twitter", label: "X / Twitter URL", type: "url" },
      { name: "youtube", label: "YouTube URL", type: "url" },
      { name: "linkedin", label: "LinkedIn URL", type: "url" },
      {
        name: "timezone",
        label: "Time zone for events",
        type: "select",
        options: ["America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "Africa/Lagos", "UTC"],
        help: "Used to show event times and decide whether an event is upcoming, current or past.",
      },
    ],
  },
  {
    key: "home",
    label: "Home page",
    description: "The hero banner and section headings on the home page.",
    fields: [
      { name: "heroTitle", label: "Hero title", full: true },
      { name: "heroSubtitle", label: "Hero subtitle", full: true },
      { name: "heroImage", label: "Hero background image", type: "image", full: true },
      { name: "heroPrimaryLabel", label: "Primary button label" },
      { name: "heroPrimaryHref", label: "Primary button link" },
      { name: "heroSecondaryLabel", label: "Secondary button label" },
      { name: "heroSecondaryHref", label: "Secondary button link" },
      { name: "eventsTitle", label: "Events section title" },
      { name: "servicesTitle", label: "Services section title" },
      { name: "servicesIntro", label: "Services section intro", type: "textarea", rows: 2, full: true },
      { name: "galleryTitle", label: "Gallery section title" },
      { name: "donateTitle", label: "Donate banner title" },
      { name: "donateText", label: "Donate banner text", type: "textarea", rows: 2, full: true },
    ],
  },
  {
    key: "about",
    label: "About page",
    description: "About Us text, mission and vision. Leaders are managed under Leadership.",
    fields: [
      { name: "title", label: "Title" },
      { name: "image", label: "About image", type: "image", full: true },
      { name: "paragraphs", label: "About text", type: "textarea", rows: 10, full: true, help: "Leave a blank line between paragraphs." },
      { name: "mission", label: "Mission", type: "textarea", rows: 3 },
      { name: "vision", label: "Vision", type: "textarea", rows: 3 },
      { name: "executivesTitle", label: "Executives heading" },
      { name: "trusteesTitle", label: "Board of Trustees heading" },
    ],
  },
  {
    key: "donate",
    label: "Donate page",
    description: "Donation page text and payment processor settings.",
    fields: [
      { name: "title", label: "Page title" },
      { name: "buttonLabel", label: "Donate button label" },
      { name: "intro", label: "Intro", type: "textarea", rows: 2, full: true },
      { name: "body", label: "Body text", type: "textarea", rows: 6, full: true, help: "Leave a blank line between paragraphs." },
      { name: "image", label: "Header image", type: "image", full: true },
      { name: "amounts", label: "Suggested amounts (USD)", help: "Comma separated, e.g. 25, 50, 100, 250" },
      {
        name: "donationUrl",
        label: "Donation link (from your payment processor)",
        type: "url",
        full: true,
        help: "When set, the Donate button sends donors here. You may include {amount} and {frequency}, e.g. https://example.com/donate?amount={amount}. Leave empty until the processor is ready.",
      },
      {
        name: "embedCode",
        label: "Donation widget embed code (optional)",
        type: "textarea",
        rows: 5,
        full: true,
        help: "Paste the embed code your processor provides (Givebutter, Zeffy, Donorbox, PayPal…). It replaces the amount picker.",
      },
      { name: "comingSoonMessage", label: "Message shown until a processor is set up", type: "textarea", rows: 2, full: true },
      { name: "otherWaysTitle", label: "Other ways to give – title" },
      { name: "otherWays", label: "Other ways to give – text", type: "textarea", rows: 3, full: true },
      { name: "taxNote", label: "Tax note", type: "textarea", rows: 2, full: true },
    ],
  },
  {
    key: "contact",
    label: "Contact",
    description: "Contact section text. Email and phone are under General.",
    fields: [
      { name: "title", label: "Title" },
      { name: "formTitle", label: "Form title" },
      { name: "intro", label: "Intro", type: "textarea", rows: 3, full: true },
      { name: "successMessage", label: "Message shown after sending", type: "textarea", rows: 2, full: true },
    ],
  },
];
