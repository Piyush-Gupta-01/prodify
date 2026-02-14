import type { Product, Transfer } from '@/types';
import { mockProducts, mockTransfers, mockTimeline, mockAlerts } from '@/mockData';
import { sleep, generateTxHash, generateProductId, generateIpfsHash } from '@/lib/utils';

export const api = {
    async getProducts(): Promise<Product[]> {
        await sleep(800);
        return mockProducts;
    },

    async getProduct(id: string): Promise<Product | undefined> {
        await sleep(500);
        return mockProducts.find(p => p.id === id);
    },

    async registerProduct(data: Partial<Product>): Promise<{ product: Product; txHash: string; ipfsHash: string }> {
        await sleep(3000);
        const product: Product = {
            id: generateProductId(),
            name: data.name || '',
            batchNumber: data.batchNumber || '',
            category: data.category || '',
            price: data.price || 0,
            manufacturingDate: data.manufacturingDate || new Date().toISOString(),
            status: 'Active',
            currentOwner: 'TechManufact Inc.',
            currentOwnerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
            verificationCount: 0,
            txHash: generateTxHash(),
            ipfsHash: generateIpfsHash(),
            manufacturer: 'TechManufact Inc.',
            manufacturerAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
            description: data.description,
        };
        return { product, txHash: product.txHash, ipfsHash: product.ipfsHash };
    },

    async getTransfers(): Promise<Transfer[]> {
        await sleep(600);
        return mockTransfers;
    },

    async initiateTransfer(data: Partial<Transfer>): Promise<Transfer> {
        await sleep(2500);
        return {
            id: `TR-${Date.now()}`,
            productId: data.productId || '',
            productName: data.productName || '',
            fromAddress: data.fromAddress || '',
            fromName: data.fromName || '',
            fromRole: data.fromRole || 'manufacturer',
            toAddress: data.toAddress || '',
            toName: data.toName || '',
            toRole: data.toRole || 'distributor',
            status: 'pending',
            location: data.location || '',
            notes: data.notes || '',
            txHash: generateTxHash(),
            timestamp: new Date().toISOString(),
        };
    },

    async confirmTransfer(transferId: string): Promise<Transfer> {
        await sleep(2000);
        const t = mockTransfers.find(t => t.id === transferId);
        return { ...t!, status: 'confirmed' };
    },

    async getTimeline(productId: string) {
        await sleep(500);
        return mockTimeline[productId] || mockTimeline['PROD-A1B2C3'];
    },

    async getAlerts() {
        await sleep(700);
        return mockAlerts;
    },

    async verifyProduct(productId: string) {
        await sleep(1200);
        const product = mockProducts.find(p => p.id === productId);
        const timeline = mockTimeline[productId] || mockTimeline['PROD-A1B2C3'];
        const isGenuine = product?.status !== 'Suspicious';
        return { product, timeline, isGenuine };
    },
};
