// Mock Supabase client for demo purposes
// In production, this would be replaced with actual Supabase configuration

import { authorizedAgencies, blacklist, caregivers, searchHistory, demoUser, reviews } from '@/data/mock-data';
import { Agency, BlacklistEntry, Caregiver, SearchHistoryItem, User, Review } from '@/types';
import { DEMO_PASSWORD } from './constants';

// Simulated delay for realistic async behavior
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock authentication
export const auth = {
  signIn: async (email: string, password: string): Promise<{ user: User | null; error: string | null }> => {
    await delay(800);

    // Check for demo password
    if (password !== DEMO_PASSWORD) {
      return { user: null, error: 'Invalid email or password' };
    }

    // Check if email belongs to an authorized agency
    const agency = authorizedAgencies.find(a => a.email === email);
    if (agency) {
      return {
        user: {
          id: agency.id,
          email: agency.email,
          name: agency.name,
          type: 'agency',
          agencyId: agency.id
        },
        error: null
      };
    }

    // For demo, allow any email with demo password
    return {
      user: {
        ...demoUser,
        email
      },
      error: null
    };
  },

  signOut: async (): Promise<void> => {
    await delay(300);
    // Clear local storage in real implementation
  },

  getUser: (): User | null => {
    // In real implementation, this would check session
    return demoUser;
  }
};

// Mock database operations
export const db = {
  // Agency operations
  agencies: {
    getByEmail: async (email: string): Promise<Agency | null> => {
      await delay(500);
      return authorizedAgencies.find(a => a.email === email) || null;
    },

    getByLicense: async (licenseNumber: string): Promise<Agency | null> => {
      await delay(500);
      return authorizedAgencies.find(a => a.licenseNumber === licenseNumber) || null;
    },

    getById: async (id: number): Promise<Agency | null> => {
      await delay(300);
      return authorizedAgencies.find(a => a.id === id) || null;
    },

    checkRegistration: async (email: string, licenseNumber: string): Promise<{ exists: boolean; agency: Agency | null }> => {
      await delay(1000);
      const agency = authorizedAgencies.find(
        a => a.email === email || a.licenseNumber === licenseNumber
      );
      return { exists: !!agency, agency: agency || null };
    }
  },

  // Blacklist operations
  blacklist: {
    check: async (ssn: string): Promise<BlacklistEntry | null> => {
      await delay(1500); // Longer delay to simulate verification process
      return blacklist.find(entry => entry.ssn === ssn) || null;
    },

    getAll: async (): Promise<BlacklistEntry[]> => {
      await delay(500);
      return blacklist;
    }
  },

  // Caregiver operations
  caregivers: {
    getAll: async (): Promise<Caregiver[]> => {
      await delay(500);
      return caregivers;
    },

    getById: async (id: number): Promise<Caregiver | null> => {
      await delay(300);
      return caregivers.find(c => c.id === id) || null;
    },

    search: async (query: string): Promise<Caregiver[]> => {
      await delay(400);
      const lowerQuery = query.toLowerCase();
      return caregivers.filter(c =>
        c.name.toLowerCase().includes(lowerQuery) ||
        c.specialty.toLowerCase().includes(lowerQuery) ||
        c.location.toLowerCase().includes(lowerQuery)
      );
    },

    filter: async (filters: {
      specialty?: string;
      rating?: number;
      location?: string;
    }): Promise<Caregiver[]> => {
      await delay(400);
      return caregivers.filter(c => {
        if (filters.specialty && c.specialty !== filters.specialty) return false;
        if (filters.rating && c.rating < filters.rating) return false;
        if (filters.location && c.location !== filters.location) return false;
        return true;
      });
    }
  },

  // Review operations
  reviews: {
    getForCaregiver: async (caregiverId: number): Promise<Review[]> => {
      await delay(300);
      return reviews.filter(r => r.caregiverId === caregiverId);
    },

    add: async (review: Omit<Review, 'id'>): Promise<Review> => {
      await delay(500);
      const newReview: Review = {
        ...review,
        id: Math.floor(Math.random() * 10000)
      };
      reviews.push(newReview);
      return newReview;
    }
  },

  // Search history operations
  searchHistory: {
    getForAgency: async (agencyId: number): Promise<SearchHistoryItem[]> => {
      await delay(400);
      return searchHistory.filter(s => s.agencyId === agencyId);
    },

    add: async (item: Omit<SearchHistoryItem, 'id'>): Promise<SearchHistoryItem> => {
      await delay(300);
      const newItem: SearchHistoryItem = {
        ...item,
        id: Math.floor(Math.random() * 10000)
      };
      searchHistory.unshift(newItem);
      return newItem;
    }
  }
};

// Export mock client
export const supabase = {
  auth,
  db
};

export default supabase;
