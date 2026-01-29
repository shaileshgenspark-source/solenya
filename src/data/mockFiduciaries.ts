// Mock Data Fiduciaries - Sample Indian companies
import { DataFiduciary } from '@/types/consent';

export const mockFiduciaries: DataFiduciary[] = [
    {
        id: 'fid_swiggy_001',
        name: 'Swiggy',
        logo: '🍔',
        category: 'Food & Delivery',
        description: 'Online food ordering and delivery platform',
        website: 'https://swiggy.com',
        dpoEmail: 'privacy@swiggy.com',
        dpoPhone: '+91-80-67466789',
        isSignificant: true,
        registrationDate: '2024-01-15',
        lastAuditDate: '2025-06-30'
    },
    {
        id: 'fid_zomato_002',
        name: 'Zomato',
        logo: '🍕',
        category: 'Food & Delivery',
        description: 'Food delivery and restaurant discovery platform',
        website: 'https://zomato.com',
        dpoEmail: 'dpo@zomato.com',
        dpoPhone: '+91-120-4684851',
        isSignificant: true,
        registrationDate: '2024-01-20',
        lastAuditDate: '2025-07-15'
    },
    {
        id: 'fid_hdfc_003',
        name: 'HDFC Bank',
        logo: '🏦',
        category: 'Banking & Finance',
        description: 'Largest private sector bank in India',
        website: 'https://hdfcbank.com',
        dpoEmail: 'dataprotection@hdfcbank.com',
        dpoPhone: '+91-22-39763700',
        isSignificant: true,
        registrationDate: '2024-01-01',
        lastAuditDate: '2025-09-01'
    },
    {
        id: 'fid_icici_004',
        name: 'ICICI Bank',
        logo: '🏛️',
        category: 'Banking & Finance',
        description: 'Leading private sector bank in India',
        website: 'https://icicibank.com',
        dpoEmail: 'dpo@icicibank.com',
        dpoPhone: '+91-22-33667777',
        isSignificant: true,
        registrationDate: '2024-01-05',
        lastAuditDate: '2025-08-20'
    },
    {
        id: 'fid_amazon_005',
        name: 'Amazon India',
        logo: '📦',
        category: 'E-commerce',
        description: 'Online shopping platform',
        website: 'https://amazon.in',
        dpoEmail: 'privacy@amazon.in',
        dpoPhone: '+91-80-26785600',
        isSignificant: true,
        registrationDate: '2024-01-10',
        lastAuditDate: '2025-07-01'
    },
    {
        id: 'fid_flipkart_006',
        name: 'Flipkart',
        logo: '🛒',
        category: 'E-commerce',
        description: 'India\'s leading e-commerce marketplace',
        website: 'https://flipkart.com',
        dpoEmail: 'privacy@flipkart.com',
        dpoPhone: '+91-80-49400000',
        isSignificant: true,
        registrationDate: '2024-01-08',
        lastAuditDate: '2025-08-10'
    },
    {
        id: 'fid_ola_007',
        name: 'Ola Cabs',
        logo: '🚗',
        category: 'Transportation',
        description: 'Ride-hailing platform',
        website: 'https://olacabs.com',
        dpoEmail: 'dpo@olacabs.com',
        dpoPhone: '+91-80-33553355',
        isSignificant: true,
        registrationDate: '2024-02-01',
        lastAuditDate: '2025-06-15'
    },
    {
        id: 'fid_uber_008',
        name: 'Uber India',
        logo: '🚕',
        category: 'Transportation',
        description: 'Ride-hailing and mobility platform',
        website: 'https://uber.com/in',
        dpoEmail: 'privacy-india@uber.com',
        dpoPhone: '+91-80-46808888',
        isSignificant: true,
        registrationDate: '2024-02-05',
        lastAuditDate: '2025-07-20'
    },
    {
        id: 'fid_paytm_009',
        name: 'Paytm',
        logo: '💳',
        category: 'Fintech',
        description: 'Digital payments and financial services',
        website: 'https://paytm.com',
        dpoEmail: 'dpo@paytm.com',
        dpoPhone: '+91-120-4770770',
        isSignificant: true,
        registrationDate: '2024-01-15',
        lastAuditDate: '2025-09-15'
    },
    {
        id: 'fid_phonepe_010',
        name: 'PhonePe',
        logo: '📱',
        category: 'Fintech',
        description: 'Digital payments platform',
        website: 'https://phonepe.com',
        dpoEmail: 'dpo@phonepe.com',
        dpoPhone: '+91-80-68727374',
        isSignificant: true,
        registrationDate: '2024-01-18',
        lastAuditDate: '2025-08-01'
    },
    {
        id: 'fid_razorpay_011',
        name: 'Razorpay',
        logo: '💰',
        category: 'Fintech',
        description: 'Payment gateway and financial services',
        website: 'https://razorpay.com',
        dpoEmail: 'dpo@razorpay.com',
        dpoPhone: '+91-80-40265555',
        isSignificant: false,
        registrationDate: '2024-03-01',
    },
    {
        id: 'fid_hotstar_012',
        name: 'Disney+ Hotstar',
        logo: '🎬',
        category: 'Entertainment',
        description: 'Video streaming platform',
        website: 'https://hotstar.com',
        dpoEmail: 'privacy@hotstar.com',
        dpoPhone: '+91-22-67089999',
        isSignificant: true,
        registrationDate: '2024-02-10',
        lastAuditDate: '2025-06-01'
    },
    {
        id: 'fid_spotify_013',
        name: 'Spotify India',
        logo: '🎵',
        category: 'Entertainment',
        description: 'Music streaming platform',
        website: 'https://spotify.com',
        dpoEmail: 'privacy-india@spotify.com',
        isSignificant: false,
        registrationDate: '2024-03-15',
    },
    {
        id: 'fid_practo_014',
        name: 'Practo',
        logo: '🏥',
        category: 'Healthcare',
        description: 'Online healthcare platform',
        website: 'https://practo.com',
        dpoEmail: 'dpo@practo.com',
        dpoPhone: '+91-80-47127000',
        isSignificant: true,
        registrationDate: '2024-02-20',
        lastAuditDate: '2025-08-15'
    },
    {
        id: 'fid_pharmeasy_015',
        name: 'PharmEasy',
        logo: '💊',
        category: 'Healthcare',
        description: 'Online pharmacy and diagnostics',
        website: 'https://pharmeasy.in',
        dpoEmail: 'privacy@pharmeasy.in',
        dpoPhone: '+91-22-66949494',
        isSignificant: false,
        registrationDate: '2024-04-01',
    },
    {
        id: 'fid_linkedin_016',
        name: 'LinkedIn India',
        logo: '💼',
        category: 'Social & Professional',
        description: 'Professional networking platform',
        website: 'https://linkedin.com',
        dpoEmail: 'privacy-india@linkedin.com',
        isSignificant: true,
        registrationDate: '2024-01-25',
        lastAuditDate: '2025-07-10'
    }
];

export const getFiduciaryById = (id: string): DataFiduciary | undefined => {
    return mockFiduciaries.find(f => f.id === id);
};

export const getFiduciariesByCategory = (category: string): DataFiduciary[] => {
    return mockFiduciaries.filter(f => f.category === category);
};

export const getSignificantFiduciaries = (): DataFiduciary[] => {
    return mockFiduciaries.filter(f => f.isSignificant);
};

export const categories = [
    'Banking & Finance',
    'E-commerce',
    'Food & Delivery',
    'Transportation',
    'Fintech',
    'Entertainment',
    'Healthcare',
    'Social & Professional'
];
