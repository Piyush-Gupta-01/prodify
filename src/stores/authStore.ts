import { create } from 'zustand';
import type { User, UserRole, Company, CompanyMembership } from '@/types';
import { mockUsers, mockCompanies, mockMemberships } from '@/mockData';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;

    // Company context
    companies: Company[];
    memberships: CompanyMembership[];
    activeCompany: Company | null;
    selectedRole: UserRole | null;   // role in active company

    login: (email: string, password: string) => Promise<void>;
    signup: (name: string, email: string, password: string, companyName: string) => Promise<void>;
    selectCompany: (companyId: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    isAuthenticated: false,
    companies: [],
    memberships: [],
    activeCompany: null,
    selectedRole: null,

    login: async (email: string, _password: string) => {
        await new Promise(r => setTimeout(r, 1200));

        // Find user by email
        const user = mockUsers.find(u => u.email === email) || mockUsers[0];

        // Find all memberships for this user
        const userMemberships = mockMemberships.filter(m => m.userId === user.id);

        // Resolve companies from memberships
        const userCompanies = userMemberships
            .map(m => mockCompanies.find(c => c.id === m.companyId))
            .filter((c): c is Company => c !== undefined);

        // Auto-select if single company (or consumer with no company)
        let activeCompany: Company | null = null;
        let selectedRole: UserRole | null = null;

        if (userCompanies.length === 1) {
            activeCompany = userCompanies[0];
            selectedRole = userMemberships.find(m => m.companyId === activeCompany!.id)?.role || null;
        } else if (userCompanies.length === 0) {
            // Consumer — no company
            selectedRole = userMemberships[0]?.role || 'consumer';
        }

        set({
            user,
            isAuthenticated: true,
            companies: userCompanies,
            memberships: userMemberships,
            activeCompany,
            selectedRole,
        });
    },

    signup: async (name: string, email: string, _password: string, companyName: string) => {
        await new Promise(r => setTimeout(r, 1500));

        const newUser: User = {
            id: `u-${Date.now()}`,
            name,
            email,
            walletAddress: `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
        };

        const newCompany: Company = {
            id: `comp-${Date.now()}`,
            code: `PRD-${companyName.substring(0, 2).toUpperCase()}${String(Math.floor(Math.random() * 900) + 100)}`,
            name: companyName || 'My Company',
            plan: 'starter',
            industry: 'General',
            createdAt: new Date().toISOString(),
        };

        const membership: CompanyMembership = {
            userId: newUser.id,
            companyId: newCompany.id,
            role: 'manufacturer',
        };

        set({
            user: newUser,
            isAuthenticated: true,
            companies: [newCompany],
            memberships: [membership],
            activeCompany: newCompany,
            selectedRole: 'manufacturer',
        });
    },

    selectCompany: (companyId: string) => {
        const { companies, memberships } = get();
        const company = companies.find(c => c.id === companyId) || null;
        const role = memberships.find(m => m.companyId === companyId)?.role || null;
        set({ activeCompany: company, selectedRole: role });
    },

    logout: () => set({
        user: null,
        isAuthenticated: false,
        companies: [],
        memberships: [],
        activeCompany: null,
        selectedRole: null,
    }),
}));
