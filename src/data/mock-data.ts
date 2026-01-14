import { Agency, BlacklistEntry, Caregiver, Review, SearchHistoryItem, Plan } from '@/types';

export const authorizedAgencies: Agency[] = [
  {
    id: 1,
    name: "ABC Home Care",
    licenseNumber: "HHA-12345",
    email: "admin@abchomecare.com",
    phone: "(305) 555-0101",
    plan: 'professional',
    searchesUsed: 23,
    searchesLimit: 50
  },
  {
    id: 2,
    name: "Sunshine Caregivers",
    licenseNumber: "HHA-67890",
    email: "info@sunshinecare.com",
    phone: "(305) 555-0102",
    plan: 'basic',
    searchesUsed: 7,
    searchesLimit: 10
  },
  {
    id: 3,
    name: "Golden Years Services",
    licenseNumber: "HHA-11111",
    email: "contact@goldenyears.com",
    phone: "(305) 555-0103",
    plan: 'unlimited',
    searchesUsed: 156,
    searchesLimit: -1
  },
  {
    id: 4,
    name: "Caring Hands Agency",
    licenseNumber: "HHA-22222",
    email: "hello@caringhands.com",
    phone: "(305) 555-0104",
    plan: 'professional',
    searchesUsed: 45,
    searchesLimit: 50
  },
  {
    id: 5,
    name: "Elite Senior Care",
    licenseNumber: "HHA-33333",
    email: "support@elitesenior.com",
    phone: "(305) 555-0105",
    plan: 'basic',
    searchesUsed: 3,
    searchesLimit: 10
  },
];

export const blacklist: BlacklistEntry[] = [
  {
    id: 1,
    name: "Maria Garcia",
    ssn: "123-45-6789",
    reason: "Patient abandonment",
    date: "2023-03-15",
    reportedBy: "ABC Home Care"
  },
  {
    id: 2,
    name: "Robert Sanchez",
    ssn: "987-65-4321",
    reason: "Theft of belongings",
    date: "2023-07-22",
    reportedBy: "Sunshine Caregivers"
  },
  {
    id: 3,
    name: "Jennifer Williams",
    ssn: "456-78-9012",
    reason: "Medication tampering",
    date: "2023-09-10",
    reportedBy: "Golden Years Services"
  },
  {
    id: 4,
    name: "Michael Brown",
    ssn: "321-54-9876",
    reason: "Elder abuse - verbal",
    date: "2023-11-05",
    reportedBy: "Caring Hands Agency"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    ssn: "654-32-1098",
    reason: "Financial exploitation",
    date: "2024-01-18",
    reportedBy: "Elite Senior Care"
  },
];

export const caregivers: Caregiver[] = [
  {
    id: 1,
    name: "Ana Rodriguez",
    photo: "/caregivers/ana.jpg",
    specialty: "Alzheimer Care",
    yearsExperience: 8,
    rating: 4.8,
    reviews: 24,
    certifications: ["CNA", "CPR", "Alzheimer Certified", "First Aid"],
    bio: "Dedicated caregiver with over 8 years of experience specializing in Alzheimer's and dementia care. Passionate about improving the quality of life for seniors and their families. Known for patience, compassion, and excellent communication skills.",
    location: "Miami, FL",
    email: "ana.rodriguez@email.com",
    phone: "(305) 555-1001",
    experience: [
      {
        id: 1,
        company: "Sunshine Caregivers",
        role: "Senior Caregiver",
        startDate: "2020-01-15",
        endDate: null,
        description: "Providing specialized care for Alzheimer's patients"
      },
      {
        id: 2,
        company: "ABC Home Care",
        role: "Caregiver",
        startDate: "2016-06-01",
        endDate: "2019-12-31",
        description: "General senior care and companionship services"
      }
    ]
  },
  {
    id: 2,
    name: "John Smith",
    photo: "/caregivers/john.jpg",
    specialty: "Post-Surgery Recovery",
    yearsExperience: 5,
    rating: 4.9,
    reviews: 18,
    certifications: ["CNA", "CPR", "Wound Care Certified"],
    bio: "Experienced caregiver specializing in post-surgical recovery care. Skilled in wound care, mobility assistance, and rehabilitation support. Committed to helping patients recover safely and comfortably in their own homes.",
    location: "Fort Lauderdale, FL",
    email: "john.smith@email.com",
    phone: "(954) 555-2002",
    experience: [
      {
        id: 1,
        company: "Golden Years Services",
        role: "Recovery Specialist",
        startDate: "2021-03-01",
        endDate: null,
        description: "Specialized post-operative care and recovery support"
      },
      {
        id: 2,
        company: "Care First Agency",
        role: "Home Health Aide",
        startDate: "2019-01-15",
        endDate: "2021-02-28",
        description: "In-home care for elderly patients"
      }
    ]
  },
  {
    id: 3,
    name: "Patricia Johnson",
    photo: "/caregivers/patricia.jpg",
    specialty: "Hospice Care",
    yearsExperience: 12,
    rating: 5.0,
    reviews: 42,
    certifications: ["RN", "Hospice Certified", "Palliative Care", "CPR"],
    bio: "Registered nurse with 12 years of experience in hospice and palliative care. Dedicated to providing compassionate end-of-life care while supporting families through difficult transitions. Expert in pain management and comfort care.",
    location: "Miami Beach, FL",
    email: "patricia.j@email.com",
    phone: "(305) 555-3003",
    experience: [
      {
        id: 1,
        company: "Compassionate Care Hospice",
        role: "Hospice Nurse",
        startDate: "2018-06-01",
        endDate: null,
        description: "End-of-life care and family support"
      },
      {
        id: 2,
        company: "Memorial Hospital",
        role: "Palliative Care Nurse",
        startDate: "2012-03-15",
        endDate: "2018-05-31",
        description: "Hospital-based palliative care services"
      }
    ]
  },
  {
    id: 4,
    name: "Carlos Martinez",
    photo: "/caregivers/carlos.jpg",
    specialty: "Physical Therapy Support",
    yearsExperience: 6,
    rating: 4.7,
    reviews: 15,
    certifications: ["PTA", "CPR", "Geriatric Care"],
    bio: "Physical therapy assistant with a focus on geriatric rehabilitation. Helping seniors regain mobility and independence through customized exercise programs and therapeutic techniques. Bilingual in English and Spanish.",
    location: "Hialeah, FL",
    email: "carlos.m@email.com",
    phone: "(305) 555-4004",
    experience: [
      {
        id: 1,
        company: "ABC Home Care",
        role: "Physical Therapy Aide",
        startDate: "2020-08-01",
        endDate: null,
        description: "In-home physical therapy support services"
      },
      {
        id: 2,
        company: "Rehab Plus Center",
        role: "PT Assistant",
        startDate: "2018-02-01",
        endDate: "2020-07-31",
        description: "Outpatient rehabilitation services"
      }
    ]
  },
  {
    id: 5,
    name: "Sarah Williams",
    photo: "/caregivers/sarah.jpg",
    specialty: "Parkinson's Care",
    yearsExperience: 7,
    rating: 4.6,
    reviews: 21,
    certifications: ["CNA", "Parkinson's Certified", "CPR", "Medication Administration"],
    bio: "Specialized caregiver with extensive experience in Parkinson's disease care. Trained in movement assistance, medication management, and fall prevention. Passionate about maintaining dignity and quality of life for those with neurological conditions.",
    location: "Coral Gables, FL",
    email: "sarah.w@email.com",
    phone: "(305) 555-5005",
    experience: [
      {
        id: 1,
        company: "Caring Hands Agency",
        role: "Parkinson's Care Specialist",
        startDate: "2019-11-01",
        endDate: null,
        description: "Specialized care for Parkinson's patients"
      },
      {
        id: 2,
        company: "Home Instead",
        role: "Senior Caregiver",
        startDate: "2017-04-15",
        endDate: "2019-10-31",
        description: "General senior care services"
      }
    ]
  },
  {
    id: 6,
    name: "David Lee",
    photo: "/caregivers/david.jpg",
    specialty: "Diabetic Care",
    yearsExperience: 4,
    rating: 4.5,
    reviews: 12,
    certifications: ["CNA", "Diabetic Care Certified", "CPR"],
    bio: "Caregiver specializing in diabetic patient care. Experienced in blood glucose monitoring, insulin administration support, and dietary management. Committed to helping patients manage their condition effectively.",
    location: "Pembroke Pines, FL",
    email: "david.lee@email.com",
    phone: "(954) 555-6006",
    experience: [
      {
        id: 1,
        company: "Elite Senior Care",
        role: "Diabetic Care Specialist",
        startDate: "2022-01-15",
        endDate: null,
        description: "Specialized diabetic patient care"
      },
      {
        id: 2,
        company: "Comfort Keepers",
        role: "Home Caregiver",
        startDate: "2020-03-01",
        endDate: "2022-01-14",
        description: "In-home senior care services"
      }
    ]
  },
  {
    id: 7,
    name: "Emily Chen",
    photo: "/caregivers/emily.jpg",
    specialty: "Dementia Care",
    yearsExperience: 9,
    rating: 4.9,
    reviews: 31,
    certifications: ["CNA", "Dementia Certified", "CPR", "Memory Care"],
    bio: "Compassionate caregiver with nearly a decade of experience in dementia and memory care. Expert in creating structured routines, managing behavioral challenges, and providing emotional support to families. Fluent in English and Mandarin.",
    location: "Boca Raton, FL",
    email: "emily.chen@email.com",
    phone: "(561) 555-7007",
    experience: [
      {
        id: 1,
        company: "Memory Care Solutions",
        role: "Lead Dementia Caregiver",
        startDate: "2019-05-01",
        endDate: null,
        description: "Specialized dementia and memory care"
      },
      {
        id: 2,
        company: "Sunrise Senior Living",
        role: "Memory Care Aide",
        startDate: "2015-08-15",
        endDate: "2019-04-30",
        description: "Assisted living memory care unit"
      }
    ]
  },
  {
    id: 8,
    name: "Marcus Johnson",
    photo: "/caregivers/marcus.jpg",
    specialty: "Stroke Recovery",
    yearsExperience: 6,
    rating: 4.7,
    reviews: 19,
    certifications: ["CNA", "Stroke Care Certified", "CPR", "Speech Therapy Support"],
    bio: "Dedicated caregiver specializing in stroke recovery and rehabilitation. Trained in mobility assistance, speech therapy support, and activities of daily living. Focused on helping patients regain independence after stroke.",
    location: "Hollywood, FL",
    email: "marcus.j@email.com",
    phone: "(954) 555-8008",
    experience: [
      {
        id: 1,
        company: "Neuro Recovery Services",
        role: "Stroke Recovery Specialist",
        startDate: "2020-07-01",
        endDate: null,
        description: "Specialized stroke rehabilitation support"
      },
      {
        id: 2,
        company: "Baptist Health",
        role: "Rehabilitation Aide",
        startDate: "2018-02-15",
        endDate: "2020-06-30",
        description: "Hospital rehabilitation department"
      }
    ]
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    caregiverId: 1,
    agencyId: 1,
    agencyName: "ABC Home Care",
    rating: 5,
    comment: "Ana is exceptional! Her experience with Alzheimer's patients really shows. She treats our clients with such patience and respect.",
    date: "2024-01-10",
    verified: true
  },
  {
    id: 2,
    caregiverId: 1,
    agencyId: 2,
    agencyName: "Sunshine Caregivers",
    rating: 5,
    comment: "We've worked with Ana for over 2 years. She's reliable, professional, and truly cares about her patients.",
    date: "2023-11-15",
    verified: true
  },
  {
    id: 3,
    caregiverId: 2,
    agencyId: 3,
    agencyName: "Golden Years Services",
    rating: 5,
    comment: "John helped one of our patients recover from hip surgery. His wound care skills are excellent.",
    date: "2024-01-05",
    verified: true
  },
  {
    id: 4,
    caregiverId: 3,
    agencyId: 1,
    agencyName: "ABC Home Care",
    rating: 5,
    comment: "Patricia is the gold standard for hospice care. Families always express deep gratitude for her compassion.",
    date: "2023-12-20",
    verified: true
  },
  {
    id: 5,
    caregiverId: 4,
    agencyId: 4,
    agencyName: "Caring Hands Agency",
    rating: 4,
    comment: "Carlos is great with our Spanish-speaking clients. Very knowledgeable about physical therapy exercises.",
    date: "2023-10-28",
    verified: true
  },
  {
    id: 6,
    caregiverId: 5,
    agencyId: 4,
    agencyName: "Caring Hands Agency",
    rating: 5,
    comment: "Sarah's expertise with Parkinson's patients is invaluable. She's helped several of our clients maintain mobility.",
    date: "2024-01-08",
    verified: true
  },
  {
    id: 7,
    caregiverId: 7,
    agencyId: 2,
    agencyName: "Sunshine Caregivers",
    rating: 5,
    comment: "Emily is outstanding with dementia patients. Her Mandarin skills have been a bonus for some families.",
    date: "2023-12-15",
    verified: true
  },
];

export const searchHistory: SearchHistoryItem[] = [
  { id: 1, date: "2024-01-15", name: "John Smith", ssn: "***-**-1234", result: "clean", agencyId: 1 },
  { id: 2, date: "2024-01-14", name: "Maria Garcia", ssn: "***-**-6789", result: "blacklisted", agencyId: 1 },
  { id: 3, date: "2024-01-13", name: "Robert Johnson", ssn: "***-**-5678", result: "clean", agencyId: 1 },
  { id: 4, date: "2024-01-12", name: "Sarah Davis", ssn: "***-**-4321", result: "clean", agencyId: 1 },
  { id: 5, date: "2024-01-11", name: "Robert Sanchez", ssn: "***-**-4321", result: "blacklisted", agencyId: 1 },
  { id: 6, date: "2024-01-10", name: "Emily Wilson", ssn: "***-**-8765", result: "clean", agencyId: 1 },
  { id: 7, date: "2024-01-09", name: "Michael Brown", ssn: "***-**-2345", result: "clean", agencyId: 1 },
  { id: 8, date: "2024-01-08", name: "Jennifer Williams", ssn: "***-**-9012", result: "blacklisted", agencyId: 1 },
  { id: 9, date: "2024-01-07", name: "David Martinez", ssn: "***-**-6543", result: "clean", agencyId: 1 },
  { id: 10, date: "2024-01-06", name: "Amanda Taylor", ssn: "***-**-7890", result: "clean", agencyId: 1 },
];

export const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    searches: 10,
    price: 100,
    features: [
      'Blacklist verification',
      'AI Profile Analysis',
      'Email support',
      'Basic reports'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    searches: 50,
    price: 500,
    features: [
      'Blacklist verification',
      'AI Profile Analysis',
      'PDF Export',
      'Priority email support',
      'Detailed reports',
      'Search history'
    ],
    recommended: true
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    searches: 'unlimited',
    price: 1000,
    features: [
      'Blacklist verification',
      'AI Profile Analysis',
      'PDF Export',
      'API Access',
      'VIP Support',
      'Custom reports',
      'Dedicated account manager',
      'White-label options'
    ]
  }
];

// Demo user for testing
export const demoUser = {
  id: 1,
  email: "demo@abchomecare.com",
  name: "Demo User",
  type: 'agency' as const,
  agencyId: 1
};

// Helper function to mask SSN
export const maskSSN = (ssn: string): string => {
  const parts = ssn.split('-');
  if (parts.length === 3) {
    return `***-**-${parts[2]}`;
  }
  return '***-**-****';
};

// Helper function to check if SSN is in blacklist
export const checkBlacklist = (ssn: string): BlacklistEntry | null => {
  return blacklist.find(entry => entry.ssn === ssn) || null;
};

// Helper function to get caregiver by ID
export const getCaregiverById = (id: number): Caregiver | undefined => {
  return caregivers.find(c => c.id === id);
};

// Helper function to get reviews for a caregiver
export const getReviewsForCaregiver = (caregiverId: number): Review[] => {
  return reviews.filter(r => r.caregiverId === caregiverId);
};
