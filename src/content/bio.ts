// Structured biography content. Every field is editable and marked with approval status.
// Do not publish unconfirmed claims as confirmed facts.

export type Approval = "pending_approval" | "approved";

export type BioField = { label: string; value: string; status: Approval; note?: string };
export type BioSection = { title: string; status: Approval; intro?: string; items: BioField[] };

export const bio = {
  headline: "Breaking Taboos. Simplifying Health. Empowering Communities.",
  status: "pending_approval" as Approval,
  intro:
    "Aidah Munzatsi is a Kenyan health communicator, journalist and digital content creator focused on making health information clear, honest and free of shame.",
  roles: [
    "Kenyan Health and Science Journalist (proposed)",
    "Digital Health Educator (proposed)",
    "Media and Communications Consultant (proposed)",
    "International AIDS Society (IAS) Scholar (proposed)",
    "Focus: Sexual and Reproductive Health and Rights (SRHR) and Non-Communicable Diseases (NCDs) (proposed)",
  ],
  sections: [
    {
      title: "Professional journey",
      status: "pending_approval",
      items: [
        {
          label: "Summary",
          value: "Personal and professional journey — to be confirmed by Aidah.",
          status: "pending_approval",
        },
      ],
    },
    {
      title: "Experience",
      status: "pending_approval",
      items: [
        {
          label: "2024–Present",
          value: "Freelance Health Journalist and Content Producer (pending confirmation).",
          status: "pending_approval",
        },
        {
          label: "2019–2024",
          value:
            "Kirk TV Kenya — Swahili News Anchor, Reporter and Producer/Host of Health Nuggets (pending confirmation).",
          status: "pending_approval",
        },
        {
          label: "2018–2019",
          value: "Redhouse Group — Assistant Producer (pending confirmation).",
          status: "pending_approval",
        },
      ],
    },
    {
      title: "Education and qualifications",
      status: "pending_approval",
      items: [
        {
          label: "Postgraduate (ongoing)",
          value:
            "Pursuing MSc in Sexual Reproductive Health Rights and Policy (MSRHRP), Amref International University (pending confirmation).",
          status: "pending_approval",
          note: "Ongoing qualification — do not present as completed.",
        },
        {
          label: "Undergraduate",
          value: "Bachelor of Journalism, Multimedia University of Kenya (pending confirmation).",
          status: "pending_approval",
        },
        {
          label: "Diploma",
          value:
            "Diploma in Broadcast Journalism, Multimedia University of Kenya (pending confirmation).",
          status: "pending_approval",
        },
        {
          label: "Class",
          value: "Class of 2018 (pending confirmation).",
          status: "pending_approval",
        },
      ],
    },
    {
      title: "Areas of expertise",
      status: "pending_approval",
      items: [
        {
          label: "Focus areas",
          value:
            "Sexual and Reproductive Health and Rights (SRHR), Non-Communicable Diseases (NCDs), health journalism, digital health education (pending confirmation).",
          status: "pending_approval",
        },
      ],
    },
    {
      title: "Achievements and recognition",
      status: "pending_approval",
      items: [
        {
          label: "Achievements",
          value:
            "To be supplied and confirmed by Aidah. No awards or affiliations are published until verified.",
          status: "pending_approval",
        },
      ],
    },
    {
      title: "Media appearances",
      status: "pending_approval",
      items: [
        {
          label: "Appearances",
          value: "To be supplied and confirmed by Aidah.",
          status: "pending_approval",
        },
      ],
    },
  ] as BioSection[],
};
