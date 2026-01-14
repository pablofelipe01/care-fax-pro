export interface Agency {
  id: number;
  name: string;
  licenseNumber: string;
  email: string;
  phone?: string;
  plan: 'basic' | 'professional' | 'unlimited';
  searchesUsed: number;
  searchesLimit: number;
}

export interface BlacklistEntry {
  id: number;
  name: string;
  ssn: string;
  reason: string;
  date: string;
  reportedBy: string;
}

export interface Caregiver {
  id: number;
  name: string;
  photo: string;
  specialty: string;
  yearsExperience: number;
  rating: number;
  reviews: number;
  certifications: string[];
  bio: string;
  location: string;
  email?: string;
  phone?: string;
  experience?: WorkExperience[];
}

export interface WorkExperience {
  id: number;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  description: string;
}

export interface Review {
  id: number;
  caregiverId: number;
  agencyId: number;
  agencyName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface SearchHistoryItem {
  id: number;
  date: string;
  name: string;
  ssn: string;
  result: 'clean' | 'blacklisted';
  agencyId: number;
}

export interface SearchResult {
  found: boolean;
  status: 'clean' | 'blacklisted';
  person?: {
    name: string;
    ssn: string;
    reason?: string;
    date?: string;
    reportedBy?: string;
  };
  profileAnalysis?: {
    linkedin: {
      found: boolean;
      experience: string;
      certifications: string;
      recommendations: number;
    };
    socialMedia: {
      reviewed: boolean;
      concerns: boolean;
      notes: string;
    };
    aiAssessment: string;
  };
}

export interface User {
  id: number;
  email: string;
  name: string;
  type: 'agency' | 'caregiver';
  agencyId?: number;
  caregiverId?: number;
}

export interface Plan {
  id: string;
  name: string;
  searches: number | 'unlimited';
  price: number;
  features: string[];
  recommended?: boolean;
}
