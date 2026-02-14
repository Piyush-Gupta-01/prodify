export type UserRole = 'manufacturer' | 'distributor' | 'retailer' | 'consumer';
export type ProductStatus = 'Active' | 'In Transfer' | 'Suspicious' | 'Completed';
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';
export type PlanTier = 'starter' | 'professional' | 'enterprise';

export interface User {
    id: string;
    name: string;
    email: string;
    walletAddress: string;
    avatar?: string;
}

export interface Company {
    id: string;
    code: string;
    name: string;
    plan: PlanTier;
    industry: string;
    logo?: string;
    createdAt: string;
}

export interface CompanyMembership {
    userId: string;
    companyId: string;
    role: UserRole;
}

export interface Product {
    id: string;
    name: string;
    batchNumber: string;
    category: string;
    price: number;
    manufacturingDate: string;
    status: ProductStatus;
    currentOwner: string;
    currentOwnerAddress: string;
    verificationCount: number;
    txHash: string;
    ipfsHash: string;
    manufacturer: string;
    manufacturerAddress: string;
    imageUrl?: string;
    description?: string;
}

export interface Transfer {
    id: string;
    productId: string;
    productName: string;
    fromAddress: string;
    fromName: string;
    fromRole: UserRole;
    toAddress: string;
    toName: string;
    toRole: UserRole;
    status: 'pending' | 'confirmed' | 'rejected';
    location: string;
    notes: string;
    txHash: string;
    timestamp: string;
}

export interface TimelineEvent {
    id: string;
    type: 'created' | 'transferred' | 'verified' | 'alert';
    title: string;
    description: string;
    timestamp: string;
    location: string;
    txHash: string;
    actor: string;
}

export interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    read: boolean;
    timestamp: string;
}

export interface CounterfeitAlert {
    id: string;
    productId: string;
    productName: string;
    severity: AlertSeverity;
    type: string;
    description: string;
    location: string;
    timestamp: string;
    riskScore: number;
}

export interface ChartData {
    name: string;
    value?: number;
    [key: string]: string | number | undefined;
}
