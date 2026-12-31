# Content Verification Report

Date: 2026-12-31
Method: code/data audit only (no live external verification performed by this agent). This report records what is in the code/seed and what still requires verification.

## Legend
- **External verification:** confirmed against an authoritative public source.
- **Aidah approval:** confirmed by Aidah Munzatsi as correct/current.
- **Status values used:** `pending_approval`, `pending_verification`, `unverified`, `verified`, `draft_pending_review`.

## Biography (all pending Aidah approval)
| Information | Source given | External verification | Aidah approval | Notes |
|---|---|---|---|---|
| Headline: "Breaking Taboos. Simplifying Health. Empowering Communities." | User-provided brief | Not externally verified | Pending | Stored as proposed in `src/content/bio.ts`. |
| Roles (Health/Science Journalist, Digital Health Educator, Media/Comms Consultant, IAS Scholar, SRHR/NCD focus) | User-provided brief | Not verified | Pending | Marked proposed/pending in UI. |
| MSc SRHRP at Amref International University (ongoing) | User-provided brief | Not verified | Pending | Explicitly marked ongoing; not presented as completed. |
| Bachelor of Journalism, Multimedia University of Kenya | User-provided brief | Not verified | Pending | Pending approval. |
| Diploma in Broadcast Journalism, Multimedia University of Kenya | User-provided brief | Not verified | Pending | Pending approval. |
| Class of 2018 | User-provided brief | Not verified | Pending | Pending approval. |
| Kirk TV Kenya roles (2019–2024) | User-provided brief | Not verified | Pending | No responsibilities/achievements invented. |
| Redhouse Group Assistant Producer (2018–2019) | User-provided brief | Not verified | Pending | Pending approval. |
| Freelance Health Journalist/Content Producer (2024–Present) | User-provided brief | Not verified | Pending | Pending approval. |

## Social/contact links (proposed; stored unconfirmed)
| Information | Source | External verification | Aidah approval | Notes |
|---|---|---|---|---|
| YouTube `https://www.youtube.com/@Aidahmunzatsi` | User-provided brief | Not checked in this pass | Pending | Seeded with `confirmed=false`. |
| Facebook `https://www.facebook.com/aidahmunzatsi/` | User-provided brief | Not checked | Pending | `confirmed=false`. |
| Instagram `https://www.instagram.com/aidah_munzatsi/` | User-provided brief | Not checked | Pending | `confirmed=false`. |
| TikTok `https://www.tiktok.com/@aidahmunzatsi` | User-provided brief | Not checked | Pending | `confirmed=false`. |
| LinkedIn `https://ke.linkedin.com/in/aidah-munzatsi-681486b8` | User-provided brief | Not checked | Pending | `confirmed=false`. |
| `munzatsi.aidah@gmail.com` | User-provided brief / existing config | Not checked | Pending | In `src/config/site.ts`. |
| `healthnuggets.ke@gmail.com` | User-provided brief / existing config | Not checked | Pending | In `src/config/site.ts`. |

## Videos (proposed entries only; no invented IDs/URLs)
| Title | Category | External verification | Aidah approval | Status |
|---|---|---|---|---|
| PEP and PrEP Explained: HIV Prevention Beyond Condoms | HIV Prevention | Not verified (no YouTube ID/URL looked up) | Pending | `pending_verification`, draft, no URL. |
| Femiplan Pills: How to Use, Benefits and Side Effects | Contraception | Not verified | Pending | `pending_verification`, draft, no URL. |
| Menstrual Cycle Explained: Understanding Your Monthly Period | Menstrual Health | Not verified | Pending | `pending_verification`, draft, no URL. |
| How to Use a Menstrual Cup: Folding, Inserting and Cleaning | Menstrual Health | Not verified | Pending | `pending_verification`, draft, no URL. |
| Oral HIV Self-Test Explained: How to Test Without Blood | HIV Prevention | Not verified | Pending | `pending_verification`, draft, no URL. |
| Diabetes and Sexual Health: What Men and Women Should Know | Non-communicable Diseases | Not verified | Pending | `pending_verification`, draft, no URL. |

## Clinics (proposed; no invented contacts/addresses/hours)
| Facility (as seeded) | Source | External verification | Aidah approval | Status |
|---|---|---|---|---|
| Family Health Options Kenya (FHOK) — Nairobi (facility to verify) | User-provided brief | Not verified | N/A | `pending_verification`, draft. No phone/address/hours. |
| Marie Stopes Kenya — Nairobi (facility to verify) | User-provided brief | Not verified | N/A | `pending_verification`, draft. Exact centre/services/contacts must be verified. |
| LVCT Health — Nairobi youth-friendly service (location to verify) | User-provided brief | Not verified | N/A | `pending_verification`, draft. Exact location/services must be verified. |
| Kenyatta National Hospital — relevant youth/reproductive health service (to verify) | User-provided brief | Not verified | N/A | `pending_verification`, draft. Exact service/location/contacts must be verified. |

## Articles (editorial drafts; not medically reviewed)
| Article | External sources used | Medical review | Status |
|---|---|---|---|
| Understanding Your Menstrual Cycle and Ovulation | WHO/Ministry of Health general links (top-level) | None | `draft`, `draft_pending_review`, no review date. |
| PEP vs PrEP: HIV Prevention Options in Kenya | WHO HIV/PrEP fact pages + MOH Kenya (top-level) | None | `draft`, `draft_pending_review`. Includes 72-hour PEP window statement per established WHO guidance language (needs medical/editorial review before publish). |
| Choosing a Contraceptive Method: Questions to Ask Your Provider | WHO contraception fact sheet + MOH Kenya | None | `draft`, `draft_pending_review`. |
| Preparing for an HIV Test: What to Expect | WHO HIV/testing services pages + MOH Kenya | None | `draft`, `draft_pending_review`. |

## Outstanding questions / manual verification needed
- Confirm all social URLs belong to Aidah and are current; obtain explicit approval before marking confirmed.
- Confirm biography details (roles, IAS scholar status, degrees/ongoing status, employment dates/titles) with Aidah.
- Locate actual YouTube videos for the 6 titles on the official channel; capture real URLs/IDs/thumbnails/descriptions.
- Verify each clinic's exact service/location/contact/hours against official sources; record verification source and date before marking verified.
- Have a qualified health reviewer review the 4 draft articles before publication; set reviewer name/date only after real review.