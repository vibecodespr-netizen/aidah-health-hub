// SAMPLE CONTENT — shown only until real content is published from the admin dashboard.
// Every item is flagged is_sample so the site labels it clearly. Nothing here describes Aidah's
// real videos, guides, partners or credentials.
import type { Article, Category, QuizQuestion, Resource, SocialLink, Video } from "@/lib/types";

export const categories: Category[] = [
  { id: "c1", slug: "sexual-reproductive-health", name: "Sexual and Reproductive Health", description: "Clear, respectful information about your body, your choices and your rights.", sort_order: 1 },
  { id: "c2", slug: "menstrual-health", name: "Menstrual Health", description: "Periods explained without shame — what is typical, and when to ask for help.", sort_order: 2 },
  { id: "c3", slug: "hiv-prevention", name: "HIV Prevention and Awareness", description: "Testing, prevention and living well — facts over fear and stigma.", sort_order: 3 },
  { id: "c4", slug: "contraception", name: "Contraception", description: "Understanding the options so you can decide what suits you, with a provider.", sort_order: 4 },
  { id: "c5", slug: "maternal-child-health", name: "Maternal and Child Health", description: "From pregnancy to the early years — care for mothers, babies and families.", sort_order: 5 },
  { id: "c6", slug: "mental-health", name: "Mental Health", description: "Talking openly about how we feel, and where support can be found.", sort_order: 6 },
  { id: "c7", slug: "nutrition-wellness", name: "Nutrition and Wellness", description: "Everyday, affordable habits that support long-term health.", sort_order: 7 },
  { id: "c8", slug: "non-communicable-diseases", name: "Non-communicable Diseases", description: "Diabetes, hypertension, cancers and more — prevention and early detection.", sort_order: 8 },
];

const base = { author: "Editorial team (sample)", medical_reviewer: null, image_url: null, status: "published" as const, is_sponsored: false, sponsor_name: null, lang: "en", is_sample: true };

export const articles: Article[] = [
  {
    ...base, id: "a1", slug: "understanding-your-menstrual-cycle", featured: true,
    title: "Understanding your menstrual cycle: the basics",
    category_slug: "menstrual-health",
    intro: "Menstruation is a normal, healthy part of life for many people — yet it is still surrounded by silence. Knowing what is happening in your body makes it easier to notice when something needs attention.",
    body: `## What the cycle is
The menstrual cycle is the monthly process in which the body prepares for a possible pregnancy. A cycle is counted from the first day of one period to the first day of the next.

## Everyone's pattern is a little different
Cycle length, how long bleeding lasts and how heavy it is vary from person to person, and can change with age, stress, illness or some contraceptive methods. Tracking your own cycle for a few months helps you learn what is usual for you.

## When to speak to a health worker
- Bleeding that is much heavier than your usual, or that lasts much longer
- Severe pain that stops you from going to school or work
- Periods that stop unexpectedly, or bleeding between periods
- Any change that worries you

## Dignity matters
Access to accurate information, menstrual products, water, private toilets and supportive communities are all part of menstrual health.`,
    key_takeaways: [
      "Menstruation is a normal body process, not something shameful.",
      "Cycles vary between people — learn what is usual for you.",
      "Heavy bleeding, severe pain or sudden changes are worth discussing with a health worker.",
    ],
    references: [
      { label: "World Health Organization — Statement on menstrual health and rights (2022)", url: "https://www.who.int/news/item/22-06-2022-who-statement-on-menstrual-health-and-rights" },
      { label: "UNICEF — Menstrual hygiene", url: "https://www.unicef.org/wash/menstrual-hygiene" },
      { label: "Ministry of Health, Kenya", url: "https://www.health.go.ke" },
    ],
    published_at: "2026-12-01", last_reviewed_at: null,
  },
  {
    ...base, id: "a2", slug: "hiv-testing-what-to-expect", featured: true,
    title: "HIV testing: what to expect",
    category_slug: "hiv-prevention",
    intro: "Testing is the only way to know your HIV status. Knowing what happens during a test can make the decision to go feel much less daunting.",
    body: `## Why testing matters
You cannot tell whether someone has HIV by looking at them. A test is the only way to know. Knowing your status lets you take the next step — prevention if the result is negative, or treatment if it is positive.

## What usually happens
- You are given information and a chance to ask questions before the test.
- Many services use rapid tests, and results are often available the same day.
- Your result is confidential.
- A positive result on a first test is confirmed with further testing before a diagnosis is given.

## After the result
If the test is negative, a health worker can talk through prevention options with you. If the test is positive, effective treatment (antiretroviral therapy) is available, and people on treatment can live long, healthy lives.

## Self-testing
HIV self-test kits are also available in many places. A reactive self-test result always needs to be confirmed at a health facility.`,
    key_takeaways: [
      "Testing is the only way to know your HIV status.",
      "Testing is confidential and you can ask questions first.",
      "Effective treatment exists — a positive result is the start of care, not the end.",
    ],
    references: [
      { label: "World Health Organization — HIV and AIDS fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/hiv-aids" },
      { label: "National AIDS & STI Control Programme (NASCOP), Kenya", url: "https://www.nascop.or.ke" },
    ],
    published_at: "2026-11-20", last_reviewed_at: null,
  },
  {
    ...base, id: "a3", slug: "contraception-knowing-your-options", featured: true,
    title: "Contraception: knowing your options",
    category_slug: "contraception",
    intro: "There is no single 'best' contraceptive method. The right one depends on your health, your plans and your preferences — and you have the right to clear information before you choose.",
    body: `## The main types
- Barrier methods, such as male and female condoms
- Short-acting hormonal methods, such as pills and injectables
- Long-acting reversible methods, such as implants and intrauterine devices (IUDs)
- Emergency contraception, used after unprotected sex
- Permanent methods

## Things worth asking a provider
- How well does this method work with typical use?
- What side effects might I notice, and what should I do about them?
- How soon can I become pregnant after stopping?
- Does it protect against sexually transmitted infections?

## Protection against infections
Condoms are the contraceptive method that also helps protect against sexually transmitted infections, including HIV. Other methods prevent pregnancy only.

## Your choice
A good provider explains the options without pressure and respects your decision.`,
    key_takeaways: [
      "Different methods suit different people and stages of life.",
      "Condoms also help protect against sexually transmitted infections, including HIV.",
      "Talk to a trained provider before starting or changing a method.",
    ],
    references: [
      { label: "World Health Organization — Family planning/contraception methods fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception" },
      { label: "Ministry of Health, Kenya", url: "https://www.health.go.ke" },
    ],
    published_at: "2026-11-05", last_reviewed_at: null,
  },
  {
    ...base, id: "a4", slug: "looking-after-your-mental-health", featured: false,
    title: "Looking after your mental health: where to start",
    category_slug: "mental-health",
    intro: "Mental health is part of health. It affects how we think, feel, cope with stress and relate to the people around us.",
    body: `## More than the absence of illness
Good mental health is not only about not having a mental health condition. It is about being able to cope with the normal stresses of life, learn and work well, and contribute to your community.

## Small, everyday supports
- Staying connected with people you trust
- Sleep, movement and regular meals
- Making time for things that give you rest or meaning
- Talking about how you feel, rather than carrying it alone

## When to seek help
If low mood, worry or distress lasts for weeks, gets in the way of daily life, or you have thoughts of harming yourself, please reach out to a health professional or a trusted helpline as soon as you can. Asking for help is a sign of strength.`,
    key_takeaways: [
      "Mental health is a core part of overall health.",
      "Connection, rest and talking openly all help.",
      "Persistent distress or thoughts of self-harm need professional support — promptly.",
    ],
    references: [
      { label: "World Health Organization — Mental health: strengthening our response", url: "https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response" },
      { label: "Ministry of Health, Kenya", url: "https://www.health.go.ke" },
    ],
    published_at: "2026-10-18", last_reviewed_at: null,
  },
];

const v = { video_url: null, thumbnail_url: null, status: "published" as const, is_sample: true };
export const videos: Video[] = [
  { ...v, id: "v1", featured: true, title: "Sample video slot: Talking about periods without shame", description: "Placeholder. Aidah's real video will appear here once its link is added in the dashboard.", category_slug: "menstrual-health", published_at: "2026-12-01" },
  { ...v, id: "v2", featured: true, title: "Sample video slot: What happens at an HIV test", description: "Placeholder. Aidah's real video will appear here once its link is added in the dashboard.", category_slug: "hiv-prevention", published_at: "2026-11-15" },
  { ...v, id: "v3", featured: false, title: "Sample video slot: Questions to ask about contraception", description: "Placeholder. Aidah's real video will appear here once its link is added in the dashboard.", category_slug: "contraception", published_at: "2026-11-01" },
];

const r = { file_url: null, is_available: false, is_paid: false, price_cents: null, currency: "KES", status: "published" as const, is_sample: true, published_at: "2026-12-01" };
export const resources: Resource[] = [
  { ...r, id: "r1", featured: true, title: "Understanding Your Menstrual Cycle", description: "A simple guide to tracking your cycle and knowing what is usual for you.", category_slug: "menstrual-health" },
  { ...r, id: "r2", featured: true, title: "Preparing for a Gynaecologist Appointment", description: "What to bring, what to expect and questions you may want to ask.", category_slug: "sexual-reproductive-health" },
  { ...r, id: "r3", featured: true, title: "Understanding Contraceptive Options", description: "A plain-language overview to read before speaking with a provider.", category_slug: "contraception" },
  { ...r, id: "r4", featured: false, title: "HIV Testing: What to Expect", description: "A step-by-step look at testing, results and what comes next.", category_slug: "hiv-prevention" },
  { ...r, id: "r5", featured: false, title: "Healthy Relationship Conversations", description: "Starting honest conversations about consent, health and boundaries.", category_slug: "sexual-reproductive-health" },
];

const q = { status: "published" as const, reviewed: false, is_sample: true };
export const quiz: QuizQuestion[] = [
  { ...q, id: "q1", category_slug: "hiv-prevention", question: "You can tell whether someone has HIV by looking at them.", options: ["Fact", "Myth"], correct_index: 1,
    explanation: "A person living with HIV can look and feel completely well. Testing is the only way to know your status.",
    source_label: "World Health Organization — HIV and AIDS fact sheet", source_url: "https://www.who.int/news-room/fact-sheets/detail/hiv-aids" },
  { ...q, id: "q2", category_slug: "contraception", question: "Which contraceptive method also helps protect against sexually transmitted infections, including HIV?", options: ["The pill", "Condoms", "The implant", "The injection"], correct_index: 1,
    explanation: "Condoms help prevent both pregnancy and sexually transmitted infections. Other methods prevent pregnancy only.",
    source_label: "World Health Organization — Family planning/contraception methods fact sheet", source_url: "https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception" },
  { ...q, id: "q3", category_slug: "menstrual-health", question: "Can someone get pregnant during their period?", options: ["Yes, it is possible", "No, never"], correct_index: 0,
    explanation: "It is less likely, but it can happen — cycles vary, and the timing of ovulation is not the same for everyone. If you want to avoid pregnancy, speak to a provider about contraception.",
    source_label: null, source_url: null },
];

// Official account links are not yet confirmed, so none are linked.
export const socialLinks: SocialLink[] = [
  { id: "s1", platform: "TikTok", handle: null, url: null, confirmed: false, sort_order: 1 },
  { id: "s2", platform: "Facebook", handle: null, url: null, confirmed: false, sort_order: 2 },
  { id: "s3", platform: "Instagram", handle: null, url: null, confirmed: false, sort_order: 3 },
  { id: "s4", platform: "YouTube", handle: null, url: null, confirmed: false, sort_order: 4 },
  { id: "s5", platform: "X", handle: null, url: null, confirmed: false, sort_order: 5 },
];
