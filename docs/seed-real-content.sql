-- Seed: proposed/real starter content for Aidah Munzatsi platform
-- SAFE / IDEMPOTENT: uses ON CONFLICT / WHERE NOT EXISTS. No deletes, no drops.
-- Run after: docs/supabase-setup.sql (and docs/migrations/001_content_and_verification_fields.sql if upgrading an existing DB).
--
-- IMPORTANT:
-- - Articles are inserted as DRAFTS awaiting editorial/medical review. They are NOT medically approved.
-- - Videos are proposed entries with pending_verification and NO invented YouTube IDs/URLs.
-- - Clinic entries are pending_verification with NO invented phone/address/hours.
-- - Social links are stored as unconfirmed until Aidah verifies ownership.

begin;

-- Ensure categories exist (same as setup).
insert into public.categories (slug, name, description, sort_order) values
  ('sexual-reproductive-health', 'Sexual and Reproductive Health', 'Clear, respectful information about your body, your choices and your rights.', 1),
  ('menstrual-health', 'Menstrual Health', 'Periods explained without shame — what is typical, and when to ask for help.', 2),
  ('hiv-prevention', 'HIV Prevention and Awareness', 'Testing, prevention and living well — facts over fear and stigma.', 3),
  ('contraception', 'Contraception', 'Understanding the options so you can decide what suits you, with a provider.', 4),
  ('maternal-child-health', 'Maternal and Child Health', 'From pregnancy to the early years — care for mothers, babies and families.', 5),
  ('mental-health', 'Mental Health', 'Talking openly about how we feel, and where support can be found.', 6),
  ('nutrition-wellness', 'Nutrition and Wellness', 'Everyday, affordable habits that support long-term health.', 7),
  ('non-communicable-diseases', 'Non-communicable Diseases', 'Diabetes, hypertension, cancers and more — prevention and early detection.', 8)
on conflict (slug) do nothing;

-- ---------- Social links (proposed; unconfirmed until Aidah approves) ----------
insert into public.social_links (platform, handle, url, confirmed, sort_order)
select 'YouTube', '@Aidahmunzatsi', 'https://www.youtube.com/@Aidahmunzatsi', false, 1
where not exists (select 1 from public.social_links where lower(platform) = 'youtube');

insert into public.social_links (platform, handle, url, confirmed, sort_order)
select 'Facebook', 'aidahmunzatsi', 'https://www.facebook.com/aidahmunzatsi/', false, 2
where not exists (select 1 from public.social_links where lower(platform) = 'facebook');

insert into public.social_links (platform, handle, url, confirmed, sort_order)
select 'Instagram', '@aidah_munzatsi', 'https://www.instagram.com/aidah_munzatsi/', false, 3
where not exists (select 1 from public.social_links where lower(platform) = 'instagram');

insert into public.social_links (platform, handle, url, confirmed, sort_order)
select 'TikTok', '@aidahmunzatsi', 'https://www.tiktok.com/@aidahmunzatsi', false, 4
where not exists (select 1 from public.social_links where lower(platform) = 'tiktok');

insert into public.social_links (platform, handle, url, confirmed, sort_order)
select 'LinkedIn', 'Aidah Munzatsi', 'https://ke.linkedin.com/in/aidah-munzatsi-681486b8', false, 5
where not exists (select 1 from public.social_links where lower(platform) = 'linkedin');

-- ---------- Articles (DRAFTS — awaiting editorial/medical review) ----------
insert into public.articles (
  slug, title, category_slug, intro, body, key_takeaways, "references",
  author, medical_reviewer, review_status, published_at, last_reviewed_at,
  status, featured, is_sample, lang
) values
(
  'understanding-your-menstrual-cycle-and-ovulation',
  'Understanding Your Menstrual Cycle and Ovulation',
  'menstrual-health',
  'The menstrual cycle is a normal body process. Understanding how it works can help you notice what is usual for you, plan for your health, and know when to seek care.',
  $body$
## What the menstrual cycle is
The menstrual cycle is the monthly pattern of changes the body goes through as it prepares for a possible pregnancy. A cycle is counted from the first day of one period to the first day of the next. Cycle length varies from person to person and can change over time.

## Main phases
- Menstruation: bleeding happens when pregnancy has not occurred and the lining of the uterus leaves the body.
- Follicular phase: the body prepares an egg and the uterus lining starts to build up.
- Ovulation: an ovary releases an egg. This usually happens once in a cycle, but the timing can vary.
- Luteal phase: after ovulation, the body prepares for a possible pregnancy. If pregnancy does not happen, the next period starts.

## Hormonal changes
Hormones such as oestrogen and progesterone rise and fall through the cycle. These changes can affect mood, energy, cervical mucus, breast tenderness and other body signs.

## Cycle variation is normal
Some people have regular cycles; others do not. Stress, illness, weight changes, breastfeeding, some medicines and some contraceptive methods can affect cycles. Tracking your own pattern over a few months helps you understand what is normal for you.

## Fertility and pregnancy considerations
Pregnancy is most likely around ovulation, but it is not possible to know the exact fertile window by calendar alone. Sperm can survive in the body for several days, and ovulation timing can shift. If you are trying to avoid pregnancy or trying to conceive, speak with a qualified health provider for advice that fits your situation.

## When to seek medical advice
- Very heavy bleeding, or bleeding that lasts much longer than usual for you
- Severe pain that stops daily activities
- Periods that suddenly stop, or bleeding between periods
- Bleeding after sex
- Any change that worries you

## Common misconceptions
- You cannot assume pregnancy is impossible during a period.
- A "normal" cycle is not the same length for everyone.
- Pain that stops you from living your life is not something you must simply endure.
$body$,
  array[
    'A menstrual cycle is counted from day one of a period to day one of the next period.',
    'Ovulation timing varies; cycle tracking helps, but calendars are not perfect for everyone.',
    'Seek care for very heavy bleeding, severe pain, missed periods, or any worrying change.'
  ],
  '[
    {"label":"World Health Organization — Adolescent health", "url":"https://www.who.int/health-topics/adolescent-health"},
    {"label":"World Health Organization — Family planning/contraception methods", "url":"https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception"},
    {"label":"Ministry of Health, Kenya", "url":"https://www.health.go.ke/"}
  ]'::jsonb,
  'Aidah Munzatsi (editorial draft)',
  null,
  'draft_pending_review',
  null,
  null,
  'draft',
  true,
  false,
  'en'
)
on conflict (slug) do nothing;

insert into public.articles (
  slug, title, category_slug, intro, body, key_takeaways, "references",
  author, medical_reviewer, review_status, published_at, last_reviewed_at,
  status, featured, is_sample, lang
) values
(
  'pep-vs-prep-hiv-prevention-options-in-kenya',
  'PEP vs PrEP: HIV Prevention Options in Kenya',
  'hiv-prevention',
  'PEP and PrEP are two different HIV prevention options. Knowing the difference can help you act quickly after a possible exposure or plan protection before exposure.',
  $body$
## What PEP is
PEP (post-exposure prophylaxis) is HIV medicine taken after a possible exposure to HIV. It is for emergency situations, not for regular ongoing prevention.

## What PrEP is
PrEP (pre-exposure prophylaxis) is medicine taken by people who do not have HIV to reduce the risk of getting HIV before a possible exposure. A health provider can help decide whether PrEP is suitable.

## How they differ
- PEP is started after a possible exposure. PrEP is used before possible exposure.
- PEP is time-sensitive and short-term. PrEP is an ongoing prevention option when needed.
- Both require guidance from a qualified health provider and HIV testing.

## Who may benefit
A health worker can assess risk and advise. PEP may be considered after events such as unprotected sex with a partner of unknown or positive HIV status, sexual assault, or certain occupational exposures. PrEP may be considered for people with ongoing HIV risk.

## When PEP needs to be started
PEP should be started as soon as possible after a possible exposure, and no later than 72 hours. The sooner it is started, the better. Do not wait — go to a health facility or HIV service point immediately.

## HIV testing and follow-up
HIV testing is part of both PEP and PrEP care. Follow-up tests may be needed depending on timing and the type of test used. A health worker will explain the schedule.

## Where to seek services in Kenya
You can seek care at health facilities, HIV clinics, and services supported through Kenya's HIV programmes. If you are unsure where to go, contact a nearby health facility or reputable HIV service provider for guidance.

## Important
This article is for education only. It does not replace medical advice or prescribe treatment.
$body$,
  array[
    'PEP is for emergency use after possible HIV exposure; PrEP is for prevention before exposure.',
    'PEP must be started as soon as possible and no later than 72 hours after possible exposure.',
    'HIV testing and professional care are essential for both options.'
  ],
  '[
    {"label":"World Health Organization — HIV and AIDS fact sheet", "url":"https://www.who.int/news-room/fact-sheets/detail/hiv-aids"},
    {"label":"World Health Organization — Pre-exposure prophylaxis (PrEP)", "url":"https://www.who.int/teams/global-hiv-hepatitis-and-stis-programmes/hiv/prevention/pre-exposure-prophylaxis"},
    {"label":"Ministry of Health, Kenya", "url":"https://www.health.go.ke/"}
  ]'::jsonb,
  'Aidah Munzatsi (editorial draft)',
  null,
  'draft_pending_review',
  null,
  null,
  'draft',
  true,
  false,
  'en'
)
on conflict (slug) do nothing;

insert into public.articles (
  slug, title, category_slug, intro, body, key_takeaways, "references",
  author, medical_reviewer, review_status, published_at, last_reviewed_at,
  status, featured, is_sample, lang
) values
(
  'choosing-a-contraceptive-method-questions-to-ask-your-provider',
  'Choosing a Contraceptive Method: Questions to Ask Your Provider',
  'contraception',
  'There is no single contraceptive method that is best for everyone. A good choice depends on your health, your plans, and what feels right for you.',
  $body$
## Available contraceptive categories
Contraceptive options include condoms, pills, injectables, implants, intrauterine devices (IUDs), emergency contraception, fertility awareness-based methods, and permanent methods. Availability may vary by facility.

## Effectiveness
Methods differ in how well they prevent pregnancy with typical use and perfect use. Ask your provider how effective a method is in real life, not just in ideal conditions.

## Possible side effects
Some methods may cause changes such as spotting, mood changes, headaches, heavier or lighter bleeding, or no period. Ask what is common, what is serious, and when to return for help.

## Medical suitability
Your health history matters. Tell the provider about medicines you take, allergies, migraines, blood pressure, smoking, breastfeeding, and any other conditions.

## Personal preferences and life plans
Think about whether you want a method you use daily, monthly, every few years, or only when having sex. Ask how quickly fertility returns after stopping.

## STI protection
Condoms are the contraceptive method that also helps protect against sexually transmitted infections, including HIV. Other methods prevent pregnancy but do not protect against STIs.

## Questions to ask a healthcare provider
- Is this method safe for me?
- How do I use it correctly?
- What side effects should I expect?
- What should I do if I miss a dose or have a problem?
- Can I switch if it does not suit me?
- Does it protect against STIs?

This article is for education only and does not replace care from a qualified provider.
$body$,
  array[
    'The best contraceptive method depends on your health, preferences, and plans.',
    'Condoms help protect against STIs, including HIV; most other methods do not.',
    'A good provider should answer your questions clearly and without pressure.'
  ],
  '[
    {"label":"World Health Organization — Family planning/contraception methods", "url":"https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception"},
    {"label":"Ministry of Health, Kenya", "url":"https://www.health.go.ke/"}
  ]'::jsonb,
  'Aidah Munzatsi (editorial draft)',
  null,
  'draft_pending_review',
  null,
  null,
  'draft',
  false,
  false,
  'en'
)
on conflict (slug) do nothing;

insert into public.articles (
  slug, title, category_slug, intro, body, key_takeaways, "references",
  author, medical_reviewer, review_status, published_at, last_reviewed_at,
  status, featured, is_sample, lang
) values
(
  'preparing-for-an-hiv-test-what-to-expect',
  'Preparing for an HIV Test: What to Expect',
  'hiv-prevention',
  'An HIV test is a normal part of taking care of your health. Knowing what to expect can make the process easier.',
  $body$
## Why HIV testing matters
HIV testing is the only way to know your HIV status. Knowing your status helps you protect your health and make informed decisions.

## Types of HIV tests
Common tests include rapid tests, laboratory tests, and HIV self-tests. A health worker or pharmacist can explain which test is available and appropriate.

## The testing process
You should receive information before testing and have a chance to ask questions. Many rapid tests use a small blood sample or oral fluid. Results may be available the same day depending on the test.

## Window periods
A test may not detect HIV immediately after exposure. This time is called the window period. If you tested soon after a possible exposure, a health worker may advise you to test again later.

## Understanding results
A negative result means HIV was not detected at the time of testing, but repeat testing may be needed depending on when exposure happened. A reactive or positive screening test needs confirmation according to the testing algorithm used.

## Confidentiality
Your test and result should be handled confidentially. You can ask how your information will be stored and who will have access.

## Where to seek testing services in Kenya
HIV testing is available at many public and private health facilities, community testing points, and other approved services. For urgent concerns after a possible recent exposure, seek care immediately.

This article is for education only and does not replace advice from a qualified health worker.
$body$,
  array[
    'Testing is the only way to know your HIV status.',
    'A recent exposure may require repeat testing because of the window period.',
    'A reactive screening result needs confirmation and follow-up care.'
  ],
  '[
    {"label":"World Health Organization — HIV and AIDS fact sheet", "url":"https://www.who.int/news-room/fact-sheets/detail/hiv-aids"},
    {"label":"World Health Organization — HIV testing services", "url":"https://www.who.int/teams/global-hiv-hepatitis-and-stis-programmes/hiv/testing-diagnostics/hiv-testing-services"},
    {"label":"Ministry of Health, Kenya", "url":"https://www.health.go.ke/"}
  ]'::jsonb,
  'Aidah Munzatsi (editorial draft)',
  null,
  'draft_pending_review',
  null,
  null,
  'draft',
  false,
  false,
  'en'
)
on conflict (slug) do nothing;

-- ---------- Videos (proposed; pending verification; NO invented URLs/IDs) ----------
insert into public.videos (title, description, category_slug, video_url, thumbnail_url, verification_status, verification_source, status, featured, is_sample)
select
  'PEP and PrEP Explained: HIV Prevention Beyond Condoms',
  'Proposed video entry. Verify the actual video on Aidah Munzatsi''s official YouTube channel before publishing.',
  'hiv-prevention', null, null, 'pending_verification',
  'https://www.youtube.com/@Aidahmunzatsi', 'draft', false, false
where not exists (select 1 from public.videos where title = 'PEP and PrEP Explained: HIV Prevention Beyond Condoms');

insert into public.videos (title, description, category_slug, video_url, thumbnail_url, verification_status, verification_source, status, featured, is_sample)
select
  'Femiplan Pills: How to Use, Benefits and Side Effects',
  'Proposed video entry. Verify the actual video on Aidah Munzatsi''s official YouTube channel before publishing.',
  'contraception', null, null, 'pending_verification',
  'https://www.youtube.com/@Aidahmunzatsi', 'draft', false, false
where not exists (select 1 from public.videos where title = 'Femiplan Pills: How to Use, Benefits and Side Effects');

insert into public.videos (title, description, category_slug, video_url, thumbnail_url, verification_status, verification_source, status, featured, is_sample)
select
  'Menstrual Cycle Explained: Understanding Your Monthly Period',
  'Proposed video entry. Verify the actual video on Aidah Munzatsi''s official YouTube channel before publishing.',
  'menstrual-health', null, null, 'pending_verification',
  'https://www.youtube.com/@Aidahmunzatsi', 'draft', false, false
where not exists (select 1 from public.videos where title = 'Menstrual Cycle Explained: Understanding Your Monthly Period');

insert into public.videos (title, description, category_slug, video_url, thumbnail_url, verification_status, verification_source, status, featured, is_sample)
select
  'How to Use a Menstrual Cup: Folding, Inserting and Cleaning',
  'Proposed video entry. Verify the actual video on Aidah Munzatsi''s official YouTube channel before publishing.',
  'menstrual-health', null, null, 'pending_verification',
  'https://www.youtube.com/@Aidahmunzatsi', 'draft', false, false
where not exists (select 1 from public.videos where title = 'How to Use a Menstrual Cup: Folding, Inserting and Cleaning');

insert into public.videos (title, description, category_slug, video_url, thumbnail_url, verification_status, verification_source, status, featured, is_sample)
select
  'Oral HIV Self-Test Explained: How to Test Without Blood',
  'Proposed video entry. Verify the actual video on Aidah Munzatsi''s official YouTube channel before publishing.',
  'hiv-prevention', null, null, 'pending_verification',
  'https://www.youtube.com/@Aidahmunzatsi', 'draft', false, false
where not exists (select 1 from public.videos where title = 'Oral HIV Self-Test Explained: How to Test Without Blood');

insert into public.videos (title, description, category_slug, video_url, thumbnail_url, verification_status, verification_source, status, featured, is_sample)
select
  'Diabetes and Sexual Health: What Men and Women Should Know',
  'Proposed video entry. Verify the actual video on Aidah Munzatsi''s official YouTube channel before publishing.',
  'non-communicable-diseases', null, null, 'pending_verification',
  'https://www.youtube.com/@Aidahmunzatsi', 'draft', false, false
where not exists (select 1 from public.videos where title = 'Diabetes and Sexual Health: What Men and Women Should Know');

-- ---------- Clinics (pending verification; NO invented contacts/hours/addresses) ----------
insert into public.clinics (name, county, town, facility_type, services, verification_status, verification_source, status)
select 'Family Health Options Kenya (FHOK) — Nairobi (facility to verify)', 'Nairobi', 'Nairobi', 'Clinic / NGO',
  array['Sexual and reproductive health services (verify)', 'Family planning (verify)', 'HIV services (verify)'],
  'pending_verification', 'Verify against official FHOK website/direct contact before publishing.', 'draft'
where not exists (select 1 from public.clinics where name = 'Family Health Options Kenya (FHOK) — Nairobi (facility to verify)');

insert into public.clinics (name, county, town, facility_type, services, verification_status, verification_source, status)
select 'Marie Stopes Kenya — Nairobi (facility to verify)', 'Nairobi', 'Nairobi', 'Clinic / NGO',
  array['Sexual and reproductive health services (verify)', 'Family planning (verify)'],
  'pending_verification', 'Verify exact Nairobi centre, services and contacts against official Marie Stopes Kenya source.', 'draft'
where not exists (select 1 from public.clinics where name = 'Marie Stopes Kenya — Nairobi (facility to verify)');

insert into public.clinics (name, county, town, facility_type, services, verification_status, verification_source, status)
select 'LVCT Health — Nairobi youth-friendly service (location to verify)', 'Nairobi', 'Nairobi', 'Health services / NGO',
  array['HIV testing (verify)', 'Youth-friendly services (verify)', 'Counselling (verify)'],
  'pending_verification', 'Verify exact Nairobi youth-friendly location and current services against official LVCT Health source.', 'draft'
where not exists (select 1 from public.clinics where name = 'LVCT Health — Nairobi youth-friendly service (location to verify)');

insert into public.clinics (name, county, town, facility_type, services, verification_status, verification_source, status)
select 'Kenyatta National Hospital — relevant youth/reproductive health service (to verify)', 'Nairobi', 'Nairobi', 'Public hospital',
  array['Reproductive health services (verify)', 'Youth-friendly services (verify)'],
  'pending_verification', 'Verify exact clinic/service name, location and contacts against official KNH source.', 'draft'
where not exists (select 1 from public.clinics where name = 'Kenyatta National Hospital — relevant youth/reproductive health service (to verify)');

-- Editorial category illustration fallbacks (safe/idempotent). Only fills missing images.
update public.articles set image_url = '/images/health/menstrual-health.svg'
  where slug = 'understanding-your-menstrual-cycle-and-ovulation' and (image_url is null or image_url = '');
update public.articles set image_url = '/images/health/hiv-prevention.svg'
  where slug = 'pep-vs-prep-hiv-prevention-options-in-kenya' and (image_url is null or image_url = '');
update public.articles set image_url = '/images/health/contraception.svg'
  where slug = 'choosing-a-contraceptive-method-questions-to-ask-your-provider' and (image_url is null or image_url = '');
update public.articles set image_url = '/images/health/hiv-prevention.svg'
  where slug = 'preparing-for-an-hiv-test-what-to-expect' and (image_url is null or image_url = '');

-- Proposed video entries: use topic illustration until a real verified YouTube thumbnail/ID exists.
update public.videos set thumbnail_url = '/images/health/hiv-prevention.svg'
  where title = 'PEP and PrEP Explained: HIV Prevention Beyond Condoms' and (thumbnail_url is null or thumbnail_url = '');
update public.videos set thumbnail_url = '/images/health/contraception.svg'
  where title = 'Femiplan Pills: How to Use, Benefits and Side Effects' and (thumbnail_url is null or thumbnail_url = '');
update public.videos set thumbnail_url = '/images/health/menstrual-health.svg'
  where title = 'Menstrual Cycle Explained: Understanding Your Monthly Period' and (thumbnail_url is null or thumbnail_url = '');
update public.videos set thumbnail_url = '/images/health/menstrual-health.svg'
  where title = 'How to Use a Menstrual Cup: Folding, Inserting and Cleaning' and (thumbnail_url is null or thumbnail_url = '');
update public.videos set thumbnail_url = '/images/health/hiv-prevention.svg'
  where title = 'Oral HIV Self-Test Explained: How to Test Without Blood' and (thumbnail_url is null or thumbnail_url = '');
update public.videos set thumbnail_url = '/images/health/general-wellness.svg'
  where title = 'Diabetes and Sexual Health: What Men and Women Should Know' and (thumbnail_url is null or thumbnail_url = '');

commit;
