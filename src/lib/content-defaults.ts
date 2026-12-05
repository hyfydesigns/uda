// Default site content, copied from https://uruanusa.org/.
// Every field here can be edited from the admin dashboard (Admin → Site Content).
// This file has no server-only imports so it can be used by the seed script too.

export type SiteSettings = {
  name: string;
  shortName: string;
  tagline: string;
  logo: string;
  email: string;
  phone: string;
  address: string;
  facebook: string;
  instagram: string;
  twitter: string;
  youtube: string;
  linkedin: string;
  footerText: string;
  timezone: string;
};

export type HomeSettings = {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroPrimaryLabel: string;
  heroPrimaryHref: string;
  heroSecondaryLabel: string;
  heroSecondaryHref: string;
  servicesTitle: string;
  servicesIntro: string;
  eventsTitle: string;
  galleryTitle: string;
  donateTitle: string;
  donateText: string;
};

export type AboutSettings = {
  title: string;
  paragraphs: string;
  image: string;
  mission: string;
  vision: string;
  executivesTitle: string;
  trusteesTitle: string;
};

export type DonateSettings = {
  title: string;
  intro: string;
  body: string;
  image: string;
  amounts: string;
  /** External donation link (PayPal, Zeffy, Givebutter, Stripe Payment Link…). Leave blank until a processor is chosen. */
  donationUrl: string;
  /** Optional embed code supplied by the donation processor (iframe / script widget). */
  embedCode: string;
  buttonLabel: string;
  comingSoonMessage: string;
  otherWaysTitle: string;
  otherWays: string;
  taxNote: string;
};

export type ContactSettings = {
  title: string;
  intro: string;
  formTitle: string;
  successMessage: string;
};

export type SettingsMap = {
  site: SiteSettings;
  home: HomeSettings;
  about: AboutSettings;
  donate: DonateSettings;
  contact: ContactSettings;
};

export type SettingsKey = keyof SettingsMap;

export const defaultSettings: SettingsMap = {
  site: {
    name: "Uruan Development Association, USA, Inc",
    shortName: "Uruan USA",
    tagline: "Fostering Unity, Development, and Cultural Engagement",
    logo: "/images/site/logo.png",
    email: "president@uruanusa.org",
    phone: "410-755-7765",
    address: "",
    facebook: "",
    instagram: "",
    twitter: "",
    youtube: "",
    linkedin: "",
    footerText:
      "A non-profit socio-cultural organization dedicated to strengthening our community through meaningful engagement and collaborative initiatives.",
    timezone: "America/New_York",
  },
  home: {
    heroTitle: "Uruan Development Association, USA, Inc",
    heroSubtitle: "Fostering Unity, Development, and Cultural Engagement",
    heroImage: "/images/site/hero.jpg",
    heroPrimaryLabel: "Learn More",
    heroPrimaryHref: "/about",
    heroSecondaryLabel: "Donate",
    heroSecondaryHref: "/donate",
    servicesTitle: "Our Services & Initiatives",
    servicesIntro:
      "Through our programs and initiatives we preserve our heritage, support development, and bring our community together.",
    eventsTitle: "Upcoming Events",
    galleryTitle: "Photo Gallery",
    donateTitle: "Support Our Mission",
    donateText:
      "Your generosity helps us preserve our cultural heritage, support development projects, and strengthen the bonds of our community.",
  },
  about: {
    title: "About Us",
    paragraphs: [
      "Uruan Development Association, USA, Inc is a non-profit socio-cultural organization dedicated to strengthening our community through meaningful engagement and collaborative initiatives. Our mission is to foster unity among community members while promoting cultural awareness and appreciation. We believe that by celebrating our shared heritage and values, we can build a stronger, more cohesive community that supports the growth and well-being of all its members.",
      "We are committed to creating opportunities for community members to connect, learn, and grow together. Through our various programs and initiatives, we work to address community needs, preserve cultural traditions, and promote sustainable development. Our organization operates with transparency and accountability, ensuring that every initiative we undertake directly benefits and empowers the members of our community.",
    ].join("\n\n"),
    image: "/images/site/about.png",
    mission:
      "To foster unity among community members while promoting cultural awareness and appreciation.",
    vision:
      "A stronger, more cohesive community that supports the growth and well-being of all its members.",
    executivesTitle: "Executives",
    trusteesTitle: "Board of Trustees",
  },
  donate: {
    title: "Donate",
    intro:
      "Your gift supports cultural preservation, community development projects, and events that bring our people together.",
    body: [
      "Uruan Development Association, USA, Inc is a non-profit organization. Every contribution — large or small — directly supports our programs and initiatives, including cultural and heritage programs, community development projects, and unity and engagement events.",
      "Thank you for helping us build a stronger, more connected community.",
    ].join("\n\n"),
    image: "/images/site/service-unity.jpg",
    amounts: "25, 50, 100, 250, 500",
    donationUrl: "",
    embedCode: "",
    buttonLabel: "Donate Now",
    comingSoonMessage:
      "Online giving is coming soon. In the meantime, please contact us to make a donation.",
    otherWaysTitle: "Other Ways to Give",
    otherWays:
      "Contact the Treasurer at treasurer@uruanusa.org or call 410-755-7765 to give by check or to discuss other ways to support the association.",
    taxNote:
      "Uruan Development Association, USA, Inc is a non-profit organization. Please consult your tax advisor regarding the deductibility of your contribution.",
  },
  contact: {
    title: "Contact Us",
    intro: "We would love to hear from you. Send us a message and a member of our team will get back to you.",
    formTitle: "Send a Message",
    successMessage: "Thank you! Your message has been sent. We will get back to you soon.",
  },
};

export const defaultMembers = [
  { name: "Mr. Eyibio Adah", title: "President", email: "president@uruanusa.org", photo: "/images/leaders/president.jpg", group: "executive" },
  { name: "Mr. Anthony IkotIdem", title: "Vice-President", email: "vicepresident@uruanusa.org", photo: "/images/leaders/vice-president.jpg", group: "executive" },
  { name: "Mr. Eugene Okon", title: "Secretary", email: "secretary@uruanusa.org", photo: "/images/leaders/secretary.jpg", group: "executive" },
  { name: "Dr. Edet Isuk", title: "Treasurer", email: "treasurer@uruanusa.org", photo: "/images/leaders/treasurer.jpg", group: "executive" },
  { name: "Mr. Dominic IkotIdem", title: "Chairman Membership Committee", email: "", photo: "/images/leaders/dominic-ikotidem.jpg", group: "trustee" },
  { name: "Mrs. Pauline Obotette", title: "Chairman Welfare & Social Committee", email: "", photo: "/images/leaders/pauline-obotette.jpg", group: "trustee" },
  { name: "Professor Magnus Bassey", title: "Member Eastern Region", email: "", photo: "/images/leaders/magnus-bassey.jpg", group: "trustee" },
  { name: "Mr. Richard Eyo", title: "Parliamentary (Executive Committee)", email: "", photo: "/images/leaders/richard-eyo.jpg", group: "trustee" },
  { name: "Obong Nte Bassey", title: "Member at Large", email: "", photo: "/images/leaders/nte-bassey.jpg", group: "trustee" },
  { name: "Dr. Tom Mbeke-Ekanem", title: "Member at Large West Coast", email: "", photo: "/images/leaders/tom-mbeke-ekanem.png", group: "trustee" },
];

export const defaultServices = [
  {
    title: "Cultural Preservation & Heritage Programs",
    description:
      "We celebrate and preserve our cultural traditions through educational programs, cultural events, and heritage initiatives that connect community members to their roots and promote cultural pride.",
    image: "/images/site/service-culture.png",
  },
  {
    title: "Community Development Projects",
    description:
      "Our organization implements sustainable development projects designed to improve quality of life, address community challenges, and create opportunities for economic and social advancement.",
    image: "/images/site/service-development.jpg",
  },
  {
    title: "Unity & Engagement Events",
    description:
      "We organize community gatherings, workshops, and networking events that bring people together, foster meaningful relationships, and strengthen the bonds that hold our community together.",
    image: "/images/site/service-unity.jpg",
  },
];
