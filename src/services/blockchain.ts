// Blockchain Service Layer - Placeholder for ethers.js integration
// This module simulates MetaMask wallet interactions

import { sleep, generateTxHash } from '@/lib/utils';

// ABI Placeholder
export const CONTRACT_ABI: string[] = [];
export const CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000';
export const SEPOLIA_CHAIN_ID = 11155111;

export const blockchain = {
    async connectWallet(): Promise<string> {
        await sleep(1500);
        // Future: const provider = new ethers.BrowserProvider(window.ethereum);
        // const accounts = await provider.send("eth_requestAccounts", []);
        return '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18';
    },

    async signMessage(message: string): Promise<string> {
        console.log('Signing message:', message);
        await sleep(1000);
        // Future: const signer = await provider.getSigner();
        // const signature = await signer.signMessage(message);
        return '0x' + 'a'.repeat(130);
    },

    async sendTransaction(to: string, data: string): Promise<{ hash: string; status: 'pending' | 'confirmed' }> {
        console.log('Sending tx to:', to, 'data:', data);
        await sleep(2000);
        // Future: const tx = await contract.registerProduct(data);
        // await tx.wait();
        return { hash: generateTxHash(), status: 'confirmed' };
    },

    async getBalance(address: string): Promise<string> {
        console.log('Getting balance for:', address);
        await sleep(300);
        return '2.4571';
    },

    async getNetwork(): Promise<{ name: string; chainId: number }> {
        await sleep(200);
        return { name: 'Sepolia Testnet', chainId: SEPOLIA_CHAIN_ID };
    },
};
