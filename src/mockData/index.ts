import type { Product, Transfer, TimelineEvent, CounterfeitAlert, ChartData, Company, CompanyMembership, User } from '@/types';

// ── Companies ──────────────────────────────────────────────────
export const mockCompanies: Company[] = [
    {
        id: 'comp-1', code: 'PRD-TM001', name: 'TechManufact Inc.',
        plan: 'enterprise', industry: 'Electronics',
        createdAt: '2024-06-15T00:00:00Z',
    },
    {
        id: 'comp-2', code: 'PRD-GD002', name: 'Global Distributors',
        plan: 'professional', industry: 'Logistics',
        createdAt: '2024-08-20T00:00:00Z',
    },
    {
        id: 'comp-3', code: 'PRD-RM003', name: 'RetailMax',
        plan: 'starter', industry: 'Retail',
        createdAt: '2025-01-10T00:00:00Z',
    },
];

// ── Users (no role/company — that comes from memberships) ──────
export const mockUsers: User[] = [
    { id: 'u1', name: 'Alex Morgan', email: 'alex@prodify.io', walletAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18' },
    { id: 'u2', name: 'Sarah Chen', email: 'sarah@distri.co', walletAddress: '0x8Ba1f109551bD432803012645Ac136ddd64DBA72' },
    { id: 'u3', name: 'James Wilson', email: 'james@retail.com', walletAddress: '0xdD870fA1b7C4700F2BD7f44238821C26f7392148' },
    { id: 'u4', name: 'Emily Davis', email: 'emily@consumer.io', walletAddress: '0x583031D1113aD414F03576BD6afaBfb302140225' },
];

// ── Memberships (user → company → role) ────────────────────────
export const mockMemberships: CompanyMembership[] = [
    // Alex belongs to 2 companies
    { userId: 'u1', companyId: 'comp-1', role: 'manufacturer' },
    { userId: 'u1', companyId: 'comp-2', role: 'distributor' },
    // Sarah belongs to 1 company
    { userId: 'u2', companyId: 'comp-2', role: 'distributor' },
    // James belongs to 1 company
    { userId: 'u3', companyId: 'comp-3', role: 'retailer' },
    // Emily is a consumer (no company)
    { userId: 'u4', companyId: '', role: 'consumer' },
];

export const mockProducts: Product[] = [
    {
        id: 'PROD-A1B2C3', name: 'EcoVolt Battery Pro', batchNumber: 'BAT-2024-001', category: 'Electronics',
        price: 299.99, manufacturingDate: '2025-12-15', status: 'Active', currentOwner: 'TechManufact Inc.',
        currentOwnerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18', verificationCount: 47,
        txHash: '0x8a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3e5f7a9b1c3d5e7f9a1b',
        ipfsHash: 'QmT5NvUtoM5n7FNSKqFfNhVZbwmKECDNt8Y7uLKwg2YQLM', manufacturer: 'TechManufact Inc.',
        manufacturerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
        description: 'High-performance lithium-ion battery with 10-year warranty',
    },
    {
        id: 'PROD-D4E5F6', name: 'PureBlend Organic Serum', batchNumber: 'SER-2024-042', category: 'Cosmetics',
        price: 89.99, manufacturingDate: '2025-11-20', status: 'In Transfer', currentOwner: 'Global Distributors',
        currentOwnerAddress: '0x8Ba1f109551bD432803012645Ac136ddd64DBA72', verificationCount: 23,
        txHash: '0x1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c',
        ipfsHash: 'QmP8rLx3BCjKJg2X9YLW8Kvp4bNTzq3hJ5mFL4NkY7VQ2u', manufacturer: 'TechManufact Inc.',
        manufacturerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
        description: 'Premium anti-aging serum with blockchain-verified ingredients',
    },
    {
        id: 'PROD-G7H8I9', name: 'AeroShield Helmet X1', batchNumber: 'HEL-2024-015', category: 'Safety',
        price: 450.00, manufacturingDate: '2025-10-05', status: 'Active', currentOwner: 'RetailMax',
        currentOwnerAddress: '0xdD870fA1b7C4700F2BD7f44238821C26f7392148', verificationCount: 112,
        txHash: '0x3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e',
        ipfsHash: 'QmR7sAzBxVjK3LP9mQDNq3b5VwFZ8hKLR2NpXT1GYjvU6w', manufacturer: 'TechManufact Inc.',
        manufacturerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
        description: 'DOT-certified safety helmet with impact sensors',
    },
    {
        id: 'PROD-J1K2L3', name: 'CryoFresh Vaccine Module', batchNumber: 'VAC-2024-008', category: 'Pharma',
        price: 1200.00, manufacturingDate: '2026-01-10', status: 'Active', currentOwner: 'TechManufact Inc.',
        currentOwnerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18', verificationCount: 89,
        txHash: '0x5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a',
        ipfsHash: 'QmW2kXmP4rLyJVbN7Q8zU3g5vDYR1hAK9cS6tE8wF0jB4x', manufacturer: 'TechManufact Inc.',
        manufacturerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
        description: 'Cold chain vaccine storage with -70°C monitoring',
    },
    {
        id: 'PROD-M4N5O6', name: 'LuxThread Silk Jacket', batchNumber: 'TEX-2024-027', category: 'Fashion',
        price: 680.00, manufacturingDate: '2025-09-18', status: 'Completed', currentOwner: 'Emily Davis',
        currentOwnerAddress: '0x583031D1113aD414F03576BD6afaBfb302140225', verificationCount: 34,
        txHash: '0x7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c',
        ipfsHash: 'QmN4kVpR8sLxJfA2MzBcU7g3wE5yT9hQ1dK6nS0jF8iC3v', manufacturer: 'TechManufact Inc.',
        manufacturerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
        description: '100% pure mulberry silk with anti-counterfeit NFC tag',
    },
    {
        id: 'PROD-P7Q8R9', name: 'NovaChem Reagent Kit', batchNumber: 'CHM-2024-055', category: 'Chemicals',
        price: 340.00, manufacturingDate: '2025-08-22', status: 'Active', currentOwner: 'Global Distributors',
        currentOwnerAddress: '0x8Ba1f109551bD432803012645Ac136ddd64DBA72', verificationCount: 67,
        txHash: '0x9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e',
        ipfsHash: 'QmS6nWqT1xKyJgB3OzDfH8i2wC4eR7kM0pU5vA9jL3sG8x', manufacturer: 'TechManufact Inc.',
        manufacturerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
        description: 'Laboratory-grade chemical reagent with purity certification',
    },
    {
        id: 'PROD-S1T2U3', name: 'TerraGrip Running Shoes', batchNumber: 'SHO-2024-033', category: 'Footwear',
        price: 195.00, manufacturingDate: '2025-11-02', status: 'In Transfer', currentOwner: 'Global Distributors',
        currentOwnerAddress: '0x8Ba1f109551bD432803012645Ac136ddd64DBA72', verificationCount: 18,
        txHash: '0xb1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2',
        ipfsHash: 'QmV9pYrS2wLxKfC4NzEgI7j3xD5hT8mQ0sU6vB1kM4oH9x', manufacturer: 'TechManufact Inc.',
        manufacturerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
        description: 'Carbon-plated running shoes with dynamic cushioning',
    },
    {
        id: 'PROD-X9Y8Z7', name: 'SolarEdge Panel 400W', batchNumber: 'SOL-2024-011', category: 'Energy',
        price: 850.00, manufacturingDate: '2025-07-30', status: 'Suspicious', currentOwner: 'Unknown',
        currentOwnerAddress: '0x1234567890AbCdEf1234567890aBcDeF12345678', verificationCount: 156,
        txHash: '0xd3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4',
        ipfsHash: 'QmX1rZsT3yMxLgD5PzFhJ8k4wB6eS9nR0vU7cA2lN5qI0x', manufacturer: 'TechManufact Inc.',
        manufacturerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
        description: 'High-efficiency monocrystalline solar panel',
    },
];

export const mockTransfers: Transfer[] = [
    {
        id: 'TR-001', productId: 'PROD-D4E5F6', productName: 'PureBlend Organic Serum',
        fromAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18', fromName: 'TechManufact Inc.', fromRole: 'manufacturer',
        toAddress: '0x8Ba1f109551bD432803012645Ac136ddd64DBA72', toName: 'Global Distributors', toRole: 'distributor',
        status: 'pending', location: 'Mumbai, India', notes: 'Handle with care - temperature sensitive',
        txHash: '0xf5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6',
        timestamp: '2026-02-14T08:30:00Z',
    },
    {
        id: 'TR-002', productId: 'PROD-S1T2U3', productName: 'TerraGrip Running Shoes',
        fromAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18', fromName: 'TechManufact Inc.', fromRole: 'manufacturer',
        toAddress: '0x8Ba1f109551bD432803012645Ac136ddd64DBA72', toName: 'Global Distributors', toRole: 'distributor',
        status: 'confirmed', location: 'Shanghai, China', notes: 'Priority shipment',
        txHash: '0xa6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7',
        timestamp: '2026-02-12T14:00:00Z',
    },
    {
        id: 'TR-003', productId: 'PROD-G7H8I9', productName: 'AeroShield Helmet X1',
        fromAddress: '0x8Ba1f109551bD432803012645Ac136ddd64DBA72', fromName: 'Global Distributors', fromRole: 'distributor',
        toAddress: '0xdD870fA1b7C4700F2BD7f44238821C26f7392148', toName: 'RetailMax', toRole: 'retailer',
        status: 'confirmed', location: 'New York, USA', notes: 'Retail distribution',
        txHash: '0xc8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9',
        timestamp: '2026-02-10T11:00:00Z',
    },
];

export const mockTimeline: Record<string, TimelineEvent[]> = {
    'PROD-A1B2C3': [
        { id: 'e1', type: 'created', title: 'Product Registered', description: 'EcoVolt Battery Pro registered on blockchain', timestamp: '2025-12-15T09:00:00Z', location: 'San Francisco, CA', txHash: '0x8a2b4c...9a1b', actor: 'TechManufact Inc.' },
        { id: 'e2', type: 'verified', title: 'Quality Check Passed', description: 'Product passed ISO 9001 quality inspection', timestamp: '2025-12-18T14:30:00Z', location: 'San Francisco, CA', txHash: '0x2c3d4e...5f6a', actor: 'QualityCert Labs' },
        { id: 'e3', type: 'transferred', title: 'Shipped to Distributor', description: 'Transferred to Global Distributors warehouse', timestamp: '2026-01-05T10:00:00Z', location: 'Mumbai, India', txHash: '0x4e5f6a...7b8c', actor: 'TechManufact Inc.' },
        { id: 'e4', type: 'transferred', title: 'Delivered to Retailer', description: 'Product received at RetailMax store', timestamp: '2026-01-20T16:00:00Z', location: 'New York, USA', txHash: '0x6a7b8c...9d0e', actor: 'Global Distributors' },
        { id: 'e5', type: 'verified', title: 'Consumer Verification', description: 'Product authenticity confirmed by end consumer', timestamp: '2026-02-10T11:30:00Z', location: 'New York, USA', txHash: '0x8c9d0e...1f2a', actor: 'Consumer' },
    ],
    'PROD-X9Y8Z7': [
        { id: 'e6', type: 'created', title: 'Product Registered', description: 'SolarEdge Panel 400W registered on blockchain', timestamp: '2025-07-30T09:00:00Z', location: 'San Francisco, CA', txHash: '0xd3e4f5...d3e4', actor: 'TechManufact Inc.' },
        { id: 'e7', type: 'transferred', title: 'Shipped to Distributor', description: 'Transferred to regional distributor', timestamp: '2025-08-15T10:00:00Z', location: 'Lagos, Nigeria', txHash: '0xe4f5a6...e4f5', actor: 'TechManufact Inc.' },
        { id: 'e8', type: 'alert', title: 'Multiple Scan Anomaly', description: 'Product scanned 45 times in 2 hours from different locations', timestamp: '2026-01-25T03:00:00Z', location: 'Multiple Locations', txHash: '—', actor: 'System' },
        { id: 'e9', type: 'alert', title: 'Suspicious Activity Flagged', description: 'Location mismatch detected - potential counterfeit', timestamp: '2026-01-25T03:15:00Z', location: 'Unknown', txHash: '—', actor: 'System' },
    ],
};

export const mockAlerts: CounterfeitAlert[] = [
    { id: 'a1', productId: 'PROD-X9Y8Z7', productName: 'SolarEdge Panel 400W', severity: 'critical', type: 'Multiple Scans', description: '156 scans from 12 different cities in 24 hours', location: 'Multiple', timestamp: '2026-02-13T03:00:00Z', riskScore: 95 },
    { id: 'a2', productId: 'PROD-D4E5F6', productName: 'PureBlend Organic Serum', severity: 'medium', type: 'Location Mismatch', description: 'Scanned in Beijing while officially in Mumbai warehouse', location: 'Beijing, China', timestamp: '2026-02-12T14:30:00Z', riskScore: 62 },
    { id: 'a3', productId: 'PROD-S1T2U3', productName: 'TerraGrip Running Shoes', severity: 'low', type: 'Unusual Pattern', description: 'Sequential scan pattern detected from single device', location: 'Jakarta, Indonesia', timestamp: '2026-02-11T09:15:00Z', riskScore: 28 },
    { id: 'a4', productId: 'PROD-A1B2C3', productName: 'EcoVolt Battery Pro', severity: 'high', type: 'QR Replication', description: 'Same QR code scanned from 3 simultaneous locations', location: 'São Paulo, Brazil', timestamp: '2026-02-10T18:45:00Z', riskScore: 78 },
];

export const monthlyRegistrations: ChartData[] = [
    { name: 'Aug', value: 12 }, { name: 'Sep', value: 19 }, { name: 'Oct', value: 28 },
    { name: 'Nov', value: 35 }, { name: 'Dec', value: 42 }, { name: 'Jan', value: 58 },
    { name: 'Feb', value: 63 },
];

export const verificationTrends: ChartData[] = [
    { name: 'Aug', genuine: 120, suspicious: 3 }, { name: 'Sep', genuine: 186, suspicious: 7 },
    { name: 'Oct', genuine: 245, suspicious: 5 }, { name: 'Nov', genuine: 310, suspicious: 11 },
    { name: 'Dec', genuine: 389, suspicious: 8 }, { name: 'Jan', genuine: 462, suspicious: 14 },
    { name: 'Feb', genuine: 518, suspicious: 19 },
];

export const geoDistribution: ChartData[] = [
    { name: 'North America', value: 35 }, { name: 'Europe', value: 25 },
    { name: 'Asia Pacific', value: 22 }, { name: 'Latin America', value: 10 },
    { name: 'Africa', value: 8 },
];
