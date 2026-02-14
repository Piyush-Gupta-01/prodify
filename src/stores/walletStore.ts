import { create } from 'zustand';

interface WalletState {
    address: string | null;
    isConnected: boolean;
    isConnecting: boolean;
    network: string;
    balance: string;
    connect: () => Promise<void>;
    disconnect: () => void;
}

export const useWalletStore = create<WalletState>((set) => ({
    address: null,
    isConnected: false,
    isConnecting: false,
    network: 'Sepolia Testnet',
    balance: '2.4571 ETH',

    connect: async () => {
        set({ isConnecting: true });
        await new Promise(r => setTimeout(r, 1500));
        set({
            address: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
            isConnected: true,
            isConnecting: false,
        });
    },

    disconnect: () => set({ address: null, isConnected: false }),
}));
