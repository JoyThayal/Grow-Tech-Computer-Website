export interface DocumentItem {
  type: string;
  documents: string;
}

export interface ServiceRequirement {
  keywords: string[];
  title: string;
  items: DocumentItem[];
}

export const cyberServiceRequirements: ServiceRequirement[] = [
  // ================= PAN CARD SERVICES =================
  {
    keywords: ["apply for new pan card", "pan card creation"],
    title: "PAN Card Creation — Required Documents",
    items: [
      {
        type: "Identity Proof",
        documents: "Aadhaar Card, Ration Card, Voter Card",
      },
      {
        type: "Address Proof",
        documents: "Aadhaar Card, Voter Card",
      },
      {
        type: "Birth Proof",
        documents:
          "Birth Certificate, Board Exam Certificate, Voter Identity Card",
      },
      {
        type: "Photograph",
        documents: "1 Copy Photo",
      },
      {
        type: "Signature",
        documents: "Signature on White Paper",
      },
    ],
  },
  {
    keywords: ["pan card correction", "data update"],
    title: "PAN Card Correction — Required Documents",
    items: [
      {
        type: "Identity Proof",
        documents: "Aadhaar Card, Ration Card, Voter Card",
      },
      {
        type: "Address Proof",
        documents: "Aadhaar Card, Voter Card",
      },
      {
        type: "PAN Proof",
        documents: "Old PAN Copy (if available)",
      },
      {
        type: "Birth Proof",
        documents:
          "Birth Certificate, Board Exam Certificate, Voter Identity Card",
      },
      {
        type: "Photograph",
        documents: "1 Copy Photo",
      },
      {
        type: "Signature",
        documents: "Signature on White Paper",
      },
    ],
  },

  // ================= AADHAAR SERVICES =================
  {
    keywords: ["for demographic update", "demographic updates"],
    title:
      "Aadhaar Seva Kendra Appointment (Demographic Update) — Required Documents",
    items: [
      {
        type: "Identity Proof",
        documents: "Aadhaar Card",
      },
      {
        type: "Contact No",
        documents: "Aadhaar Linked Mobile Number",
      },
    ],
  },
  {
    keywords: ["aadhaar address update", "address update"],
    title: "Aadhaar Address Update — Required Documents",
    items: [
      {
        type: "Identity Proof",
        documents: "Aadhaar Card",
      },
      {
        type: "Contact No",
        documents: "Aadhaar Linked Mobile Number",
      },
      {
        type: "Address Proof",
        documents:
          "Voter Card, Ration Card, Head of the Family Member's Aadhaar Card",
      },
      {
        type: "Appearing",
        documents: "Physical appearing needed in shop",
      },
    ],
  },
  {
    keywords: ["aadhaar email update", "email update"],
    title: "Aadhaar Email Update — Required Documents",
    items: [
      {
        type: "Identity Proof",
        documents: "Aadhaar Card",
      },
      {
        type: "Contact No",
        documents: "Aadhaar Linked Mobile Number",
      },
      {
        type: "Linked Email",
        documents: "Linked Email Address",
      },
      {
        type: "Current Mobile",
        documents: "Current Mobile Number",
      },
      {
        type: "Appearing",
        documents: "Physical appearing needed in shop",
      },
    ],
  },
  {
    keywords: ["for new aadhaar creation", "new aadhar creation"],
    title:
      "Aadhaar Seva Kendra Appointment (New Aadhaar Creation) — Required Documents",
    items: [
      {
        type: "Identity Proof",
        documents:
          "Birth Certificate (if above 5 years: Ration Card, Voter Card)",
      },
      {
        type: "Birth Proof",
        documents: "Birth Certificate",
      },
      {
        type: "Contact Detail",
        documents: "Guardian's or Self Mobile Number, Email ID",
      },
    ],
  },
  {
    keywords: ["aadhaar pvc card order", "pvc card"],
    title: "Aadhaar PVC Card Order — Required Documents",
    items: [
      {
        type: "Aadhaar Proof",
        documents: "Aadhaar Card, Enrollment ID",
      },
      {
        type: "Linked No",
        documents: "Aadhaar Linked Mobile Number",
      },
    ],
  },
  {
    keywords: ["aadhaar mobile number update", "aadhar mobile update"],
    title: "Aadhaar Mobile Number Update — Required Details",
    items: [
      {
        type: "Aadhaar Proof",
        documents: "Aadhaar Card, Enrollment ID",
      },
      {
        type: "Appearing",
        documents: "Physical appearing needed in shop",
      },
      {
        type: "Linked Mobile",
        documents: "Linked Mobile Number",
      },
      {
        type: "Current Mobile",
        documents: "Current Mobile Number",
      },
    ],
  },
];

// 🔍 সিলেক্ট করা সার্ভিস বা ইস্যু অনুযায়ী ম্যাচিং ডকুমেন্ট লিস্ট বের করার ফাংশন
export function getMatchedRequirements(
  service: string | null,
  issue: string | null,
): ServiceRequirement[] {
  const combined = `${service || ""} ${issue || ""}`.toLowerCase().trim();
  if (!combined) return [];

  return cyberServiceRequirements.filter((req) =>
    req.keywords.some((key) => combined.includes(key)),
  );
}
