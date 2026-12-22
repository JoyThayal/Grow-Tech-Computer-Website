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
  // ================= SEASONAL & SPECIAL PORTAL =================
  {
    keywords: ["custom form / portal inquiry"],
    title: "Seasonal / Special Portal — General Checklist",
    items: [
      {
        type: "Identity & Contact",
        documents: "Aadhaar Card & Active Mobile Number (for OTP)",
      },
      {
        type: "Supporting Docs",
        documents: "Marksheet / Income / Caste Certificate (as per portal)",
      },
      {
        type: "Bank & Photo",
        documents: "Bank Passbook Copy & 1 Passport Size Photo",
      },
    ],
  },
  {
    keywords: ["bharsha", "yuva shakti"],
    title: "BHARSHA (Yuva Shakti) Scheme — Required Documents",
    items: [
      {
        type: "Applicant's Documents",
        documents:
          "Aadhaar Card, PAN Card, Voter ID Card, Educational Marksheet & Certificate, Passport Size Picture",
      },
      {
        type: "Father's Documents",
        documents: "Aadhaar Card, Voter ID Card",
      },
      {
        type: "Mother's Documents",
        documents: "Aadhaar Card, Voter ID Card",
      },
    ],
  },

  // ================= AADHAAR SERVICES =================
  {
    keywords: ["aadhaar mobile number update"],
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
  {
    keywords: ["aadhaar address update"],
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
    keywords: ["aadhaar email update"],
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
    keywords: ["aadhaar pvc card order"],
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
    keywords: ["for new aadhaar creation"],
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
    keywords: ["for demographic update"],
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

  // ================= PAN CARD SERVICES =================
  {
    keywords: ["apply for new pan card"],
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
    keywords: ["pan card correction"],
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
  {
    keywords: ["pan–aadhaar linking", "pan-aadhaar linking"],
    title: "PAN–Aadhaar Linking — Required Documents",
    items: [
      {
        type: "PAN Details",
        documents: "PAN Card Copy",
      },
      {
        type: "Aadhaar Details",
        documents: "Aadhaar Card Copy",
      },
      {
        type: "Contact No",
        documents: "Active Mobile Number (for OTP verification)",
      },
    ],
  },

  // ================= VOTER ID SERVICES =================
  {
    keywords: ["apply for new voter id card"],
    title: "New Voter ID Application — Required Documents",
    items: [
      {
        type: "Age & Birth Proof",
        documents: "Birth Certificate, Madhyamik Admit Card, Aadhaar Card",
      },
      {
        type: "Address Proof",
        documents: "Aadhaar Card, Ration Card",
      },
      {
        type: "Family EPIC",
        documents: "Father's / Mother's / Spouse's Voter ID Card Copy",
      },
      {
        type: "Photo & Contact",
        documents: "1 Passport Size Photo & Active Mobile Number",
      },
    ],
  },
  {
    keywords: ["voter id correction"],
    title: "Voter ID Correction — Required Documents",
    items: [
      {
        type: "Existing Voter ID",
        documents: "Old Voter ID Card Copy",
      },
      {
        type: "Supporting Proof",
        documents:
          "Aadhaar Card / Birth Certificate / Ration Card (as per correction)",
      },
      {
        type: "Contact No",
        documents: "Active Mobile Number (for OTP)",
      },
    ],
  },
  {
    keywords: ["mobile number linking with voter id"],
    title: "Voter ID Mobile Number Linking — Required Documents",
    items: [
      {
        type: "Voter Proof",
        documents: "Voter ID Card Copy",
      },
      {
        type: "Identity Proof",
        documents: "Aadhaar Card Copy",
      },
      {
        type: "Mobile No",
        documents: "Mobile Number to be linked (for OTP)",
      },
    ],
  },

  // ================= RATION CARD SERVICES =================
  {
    keywords: ["apply for new ration card"],
    title: "New Ration Card Application — Required Documents",
    items: [
      {
        type: "Identity & Age",
        documents: "Aadhaar Card (Birth Certificate if below 5 years)",
      },
      {
        type: "Family Ration Card",
        documents: "Head of Family's Digital Ration Card Copy",
      },
      {
        type: "Contact No",
        documents: "Aadhaar / Family Linked Mobile Number",
      },
    ],
  },
  {
    keywords: ["ration card update / correction"],
    title: "Ration Card Update / Correction — Required Documents",
    items: [
      {
        type: "Ration Card",
        documents: "Existing Digital Ration Card Copy",
      },
      {
        type: "Identity Proof",
        documents: "Aadhaar Card Copy",
      },
      {
        type: "Contact No",
        documents: "Registered Mobile Number (for OTP)",
      },
    ],
  },
  {
    keywords: ["mobile number link / delink"],
    title: "Ration Card Mobile Link / Delink — Required Documents",
    items: [
      {
        type: "Ration Card",
        documents: "Digital Ration Card Copy",
      },
      {
        type: "Identity Proof",
        documents: "Aadhaar Card Copy",
      },
      {
        type: "Mobile No",
        documents: "Active Mobile Number (for OTP)",
      },
    ],
  },

  // ================= PROPERTY SERVICES =================
  {
    keywords: [
      "property tax — municipal area",
      "property tax - municipal area",
    ],
    title: "Municipal Property Tax — Required Details",
    items: [
      {
        type: "Property Details",
        documents: "Holding Number / Assessee ID / Old Tax Receipt",
      },
      {
        type: "Owner ID",
        documents: "Owner's Aadhaar Card & Mobile Number",
      },
    ],
  },
  {
    keywords: ["property revenue / khajna payment"],
    title: "Property Revenue / Khajna Payment — Required Details",
    items: [
      {
        type: "Land Details",
        documents:
          "Mouza Name, JL No, Khatian No & Dag No (Porcha Copy / Old Khajna Receipt)",
      },
      {
        type: "Contact No",
        documents: "Applicant's Mobile Number",
      },
      {
        type: "Identity Proof",
        documents: "Applicant's Aadhaar Card Copy",
      },
    ],
  },
  {
    keywords: ["apply for porcha"],
    title: "Porcha Application — Required Details",
    items: [
      {
        type: "Land Information",
        documents: "District, Block, Mouza, Khatian No / Dag No",
      },
      {
        type: "Applicant Info",
        documents: "Aadhaar Card & Active Mobile Number",
      },
    ],
  },

  // ================= TRADE LICENSE SERVICES =================
  {
    keywords: [
      "new trade license application (municipal)",
      "new trade license application (panchayat)",
    ],
    title: "New Trade License Application — Required Documents",
    items: [
      {
        type: "Owner Identity",
        documents: "Aadhaar Card, PAN Card & Passport Photo",
      },
      {
        type: "Shop / Land Proof",
        documents:
          "Current - Property Tax Receipt / Porcha / Rent Agreement + NOC",
      },
      {
        type: "Business Details",
        documents: "Shop Name, Business Type & Contact Number",
      },
      {
        type: "Mutation Details",
        documents: "Mutation Certificate",
      },
    ],
  },
  {
    keywords: [
      "trade license renewal (municipal)",
      "trade license renewal (panchayat)",
    ],
    title: "Trade License Renewal — Required Documents",
    items: [
      {
        type: "Owner Identity",
        documents: "Aadhaar Card, PAN Card & Passport Photo",
      },
      {
        type: "Shop / Land Proof",
        documents:
          "Current - Property Tax Receipt / Porcha / Rent Agreement + NOC",
      },
      {
        type: "Previous License",
        documents: "Old Trade License Certificate Copy",
      },
      {
        type: "Contact Details",
        documents: "Registered Mobile Number",
      },
    ],
  },
  {
    keywords: ["trade license cancellation"],
    title: "Trade License Cancellation — Required Documents",
    items: [
      {
        type: "Existing License",
        documents: "Original / Copy of Current Trade License",
      },
      {
        type: "Owner Identity",
        documents: "Aadhaar Card & Registered Mobile Number",
      },
    ],
  },
  {
    keywords: ["trade license data change / update"],
    title: "Trade License Data Change / Update — Required Documents",
    items: [
      {
        type: "Existing License",
        documents: "Current Trade License Copy",
      },
      {
        type: "Supporting Proof",
        documents: "Aadhaar Card / Updated Rent Agreement / Tax Receipt",
      },
    ],
  },

  // ================= CERTIFICATE SERVICES =================
  {
    keywords: ["new birth certificate application"],
    title: "New Birth Certificate Application — Required Documents",
    items: [
      {
        type: "Hospital Proof",
        documents: "Hospital / Nursing Home Discharge Summary",
      },
      {
        type: "Parents' ID",
        documents: "Mother's & Father's Aadhaar Card & Voter Card",
      },
      {
        type: "Contact No",
        documents: "Parents' Active Mobile Number",
      },
    ],
  },
  {
    keywords: ["delayed birth certificate application"],
    title: "Delayed Birth Certificate Application — Required Documents",
    items: [
      {
        type: "Birth & Hospital Proof",
        documents: "Hospital Discharge Certificate / School Admission Record",
      },
      {
        type: "Legal Affidavit",
        documents:
          "First Class Magistrate Affidavit & Non-Availability Certificate",
      },
      {
        type: "Parents' ID",
        documents: "Mother's & Father's Aadhaar Card & Mobile Number",
      },
    ],
  },
  {
    keywords: ["old birth certificate to digital", "dob digitization"],
    title: "Old Birth Certificate to Digital — Required Documents",
    items: [
      {
        type: "Applicant's Identity Proof",
        documents: "Aadhaar Card",
      },
      {
        type: "Applicant's Birth Proof",
        documents: "Birth Certificate / Discharge Certificate",
      },
      {
        type: "Father's Documents",
        documents: "Aadhaar Card",
      },
      {
        type: "Mother's Documents",
        documents: "Aadhaar Card",
      },
    ],
  },
  {
    keywords: ["death certificate application"],
    title: "Death Certificate Application — Required Documents",
    items: [
      {
        type: "Medical / Cremation Proof",
        documents:
          "Hospital Death Summary / Doctor Certificate & Burning Ghat Receipt",
      },
      {
        type: "Deceased & Applicant ID",
        documents:
          "Deceased's Aadhaar/Voter Card & Applicant's Aadhaar + Mobile No",
      },
    ],
  },
  {
    keywords: ["delayed death certificate application"],
    title: "Delayed Death Certificate Application — Required Documents",
    items: [
      {
        type: "Death Proof",
        documents: "Doctor Certificate / Cremation or Burial Receipt",
      },
      {
        type: "Legal Affidavit",
        documents: "Magistrate Affidavit & Non-Availability Certificate",
      },
      {
        type: "ID Proofs",
        documents: "Deceased's ID Proof & Applicant's Aadhaar + Mobile Number",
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
