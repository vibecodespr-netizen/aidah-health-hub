export const site = {
  name: "Aidah Munzatsi",
  tagline: "Breaking Taboos. Simplifying Health. Empowering Communities.",
  description:
    "The official digital home of Aidah Munzatsi — Kenyan health communicator, journalist and digital content creator. Clear, trustworthy health education.",
  contacts: {
    brandEmail: "munzatsi.aidah@gmail.com",
    mediaEmail: "healthnuggets.ke@gmail.com",
    phoneDisplay: "+254 715 113299",
    phoneE164: "+254715113299",
    whatsapp: "https://wa.me/254715113299",
  },
} as const;

export const mainNav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Aidah" },
  { to: "/health-hub", label: "Health Hub" },
  { to: "/watch-and-learn", label: "Watch & Learn" },
  { to: "/resources", label: "Resources" },
  { to: "/work-with-aidah", label: "Work With Aidah" },
  { to: "/contact", label: "Contact" },
] as const;

export const services = [
  { title: "Public speaking & keynotes", text: "Talks that make complex health topics clear, human and memorable." },
  { title: "Panel moderation", text: "Guiding conversations so every voice is heard and audiences leave informed." },
  { title: "Health awareness campaigns", text: "Campaign messaging and content that meets communities where they are." },
  { title: "Digital health communication", text: "Short-form video, explainers and social content built for understanding." },
  { title: "Media training", text: "Helping health professionals and teams speak plainly to the public and press." },
  { title: "Public health communications consultancy", text: "Strategy, messaging and review for health programmes and institutions." },
  { title: "Brand & NGO partnerships", text: "Carefully vetted collaborations, always clearly disclosed to the audience." },
] as const;

export const locales = [
  { code: "en", label: "English", available: true },
  { code: "sw", label: "Kiswahili", available: false },
] as const;
