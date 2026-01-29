// Mock Consents - Sample user consent data
import { Consent, ConsentEvent, ConsentSummary } from '@/types/consent';

export const mockConsents: Consent[] = [
    {
        id: 'con_001',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_swiggy_001',
        fiduciaryName: 'Swiggy',
        fiduciaryLogo: '🍔',
        fiduciaryCategory: 'Food & Delivery',
        status: 'GRANTED',
        purposes: [
            { id: 'p1', name: 'Order Fulfillment', description: 'To process and deliver your food orders', isRequired: true },
            { id: 'p2', name: 'Location Tracking', description: 'To show nearby restaurants and track delivery', isRequired: true },
            { id: 'p3', name: 'Personalized Offers', description: 'To send you personalized discounts and offers', isRequired: false },
        ],
        dataTypes: ['Name', 'Phone', 'Address', 'Location', 'Order History', 'Payment Info'],
        grantedAt: '2024-06-15T10:30:00Z',
        validUntil: '2026-06-15T10:30:00Z',
        lastUpdated: '2025-12-10T14:20:00Z',
    },
    {
        id: 'con_002',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_zomato_002',
        fiduciaryName: 'Zomato',
        fiduciaryLogo: '🍕',
        fiduciaryCategory: 'Food & Delivery',
        status: 'GRANTED',
        purposes: [
            { id: 'p1', name: 'Service Delivery', description: 'To process food orders', isRequired: true },
            { id: 'p2', name: 'Location Services', description: 'For restaurant discovery and delivery tracking', isRequired: true },
        ],
        dataTypes: ['Name', 'Phone', 'Address', 'Location', 'Order History'],
        grantedAt: '2024-08-20T09:15:00Z',
        validUntil: '2026-08-20T09:15:00Z',
        lastUpdated: '2025-11-05T16:45:00Z',
    },
    {
        id: 'con_003',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_hdfc_003',
        fiduciaryName: 'HDFC Bank',
        fiduciaryLogo: '🏦',
        fiduciaryCategory: 'Banking & Finance',
        status: 'GRANTED',
        purposes: [
            { id: 'p1', name: 'Banking Services', description: 'To provide banking and financial services', isRequired: true },
            { id: 'p2', name: 'KYC Compliance', description: 'For regulatory compliance and identity verification', isRequired: true },
            { id: 'p3', name: 'Credit Assessment', description: 'To assess creditworthiness for loans', isRequired: false },
            { id: 'p4', name: 'Marketing', description: 'To send information about new products', isRequired: false },
        ],
        dataTypes: ['Name', 'PAN', 'Aadhaar', 'Address', 'Income Details', 'Transaction History', 'Biometric'],
        grantedAt: '2023-01-10T11:00:00Z',
        validUntil: '2028-01-10T11:00:00Z',
        lastUpdated: '2025-10-15T09:30:00Z',
    },
    {
        id: 'con_004',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_amazon_005',
        fiduciaryName: 'Amazon India',
        fiduciaryLogo: '📦',
        fiduciaryCategory: 'E-commerce',
        status: 'GRANTED',
        purposes: [
            { id: 'p1', name: 'Order Processing', description: 'To process and fulfill your orders', isRequired: true },
            { id: 'p2', name: 'Delivery', description: 'To deliver products to your address', isRequired: true },
            { id: 'p3', name: 'Recommendations', description: 'To provide personalized product recommendations', isRequired: false },
            { id: 'p4', name: 'Third Party Sharing', description: 'To share data with delivery partners', isRequired: true },
        ],
        dataTypes: ['Name', 'Email', 'Phone', 'Address', 'Purchase History', 'Browsing History', 'Payment Info'],
        grantedAt: '2022-05-20T14:45:00Z',
        validUntil: '2027-05-20T14:45:00Z',
        lastUpdated: '2026-01-02T11:20:00Z',
    },
    {
        id: 'con_005',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_ola_007',
        fiduciaryName: 'Ola Cabs',
        fiduciaryLogo: '🚗',
        fiduciaryCategory: 'Transportation',
        status: 'REVOKED',
        purposes: [
            { id: 'p1', name: 'Ride Booking', description: 'To book and manage rides', isRequired: true },
            { id: 'p2', name: 'Location Tracking', description: 'For pickup and drop location', isRequired: true },
        ],
        dataTypes: ['Name', 'Phone', 'Location', 'Travel History'],
        grantedAt: '2024-03-10T08:00:00Z',
        validUntil: '2026-03-10T08:00:00Z',
        lastUpdated: '2025-09-20T17:30:00Z',
        revocationReason: 'Switched to alternative service',
        revocationAcknowledged: true,
    },
    {
        id: 'con_006',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_uber_008',
        fiduciaryName: 'Uber India',
        fiduciaryLogo: '🚕',
        fiduciaryCategory: 'Transportation',
        status: 'GRANTED',
        purposes: [
            { id: 'p1', name: 'Ride Services', description: 'To provide ride-hailing services', isRequired: true },
            { id: 'p2', name: 'Safety Features', description: 'For trip safety and emergency services', isRequired: true },
        ],
        dataTypes: ['Name', 'Phone', 'Email', 'Location', 'Trip History', 'Payment Info'],
        grantedAt: '2025-01-05T12:00:00Z',
        validUntil: '2027-01-05T12:00:00Z',
        lastUpdated: '2025-01-05T12:00:00Z',
    },
    {
        id: 'con_007',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_paytm_009',
        fiduciaryName: 'Paytm',
        fiduciaryLogo: '💳',
        fiduciaryCategory: 'Fintech',
        status: 'GRANTED',
        purposes: [
            { id: 'p1', name: 'Payment Services', description: 'To process digital payments', isRequired: true },
            { id: 'p2', name: 'KYC', description: 'For regulatory compliance', isRequired: true },
            { id: 'p3', name: 'Financial Products', description: 'To offer loans and insurance', isRequired: false },
        ],
        dataTypes: ['Name', 'Phone', 'Email', 'PAN', 'Bank Account', 'Transaction History'],
        grantedAt: '2023-07-18T15:30:00Z',
        validUntil: '2026-07-18T15:30:00Z',
        lastUpdated: '2025-11-28T10:15:00Z',
    },
    {
        id: 'con_008',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_hotstar_012',
        fiduciaryName: 'Disney+ Hotstar',
        fiduciaryLogo: '🎬',
        fiduciaryCategory: 'Entertainment',
        status: 'GRANTED',
        purposes: [
            { id: 'p1', name: 'Streaming Services', description: 'To provide video streaming', isRequired: true },
            { id: 'p2', name: 'Content Personalization', description: 'To recommend content based on viewing history', isRequired: false },
        ],
        dataTypes: ['Name', 'Email', 'Watch History', 'Device Info', 'Payment Info'],
        grantedAt: '2024-11-01T18:00:00Z',
        validUntil: '2025-11-01T18:00:00Z',
        lastUpdated: '2024-11-01T18:00:00Z',
    },
    {
        id: 'con_009',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_practo_014',
        fiduciaryName: 'Practo',
        fiduciaryLogo: '🏥',
        fiduciaryCategory: 'Healthcare',
        status: 'GRANTED',
        purposes: [
            { id: 'p1', name: 'Healthcare Services', description: 'To book doctor appointments and consultations', isRequired: true },
            { id: 'p2', name: 'Health Records', description: 'To store and manage health records', isRequired: false },
        ],
        dataTypes: ['Name', 'Phone', 'Email', 'Health Records', 'Prescription History', 'Medical History'],
        grantedAt: '2025-02-14T09:00:00Z',
        validUntil: '2027-02-14T09:00:00Z',
        lastUpdated: '2025-12-20T14:00:00Z',
    },
    {
        id: 'con_010',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_linkedin_016',
        fiduciaryName: 'LinkedIn India',
        fiduciaryLogo: '💼',
        fiduciaryCategory: 'Social & Professional',
        status: 'PENDING',
        purposes: [
            { id: 'p1', name: 'Professional Network', description: 'To create and manage professional profile', isRequired: true },
        ],
        dataTypes: ['Name', 'Email', 'Work History', 'Education', 'Skills'],
        grantedAt: '2026-01-28T10:00:00Z',
        validUntil: '2028-01-28T10:00:00Z',
        lastUpdated: '2026-01-28T10:00:00Z',
    },
];

export const mockConsentEvents: ConsentEvent[] = [
    {
        id: 'evt_001',
        consentId: 'con_001',
        principalId: 'usr_demo_001',
        action: 'GRANT',
        timestamp: '2024-06-15T10:30:00Z',
        scope: { purposes: ['Order Fulfillment', 'Location Tracking', 'Personalized Offers'] },
        proof: { noticeVersion: 'v2.1.0', noticeHash: 'sha256:abc123...', interactionContext: { platform: 'Android' } }
    },
    {
        id: 'evt_002',
        consentId: 'con_005',
        principalId: 'usr_demo_001',
        action: 'REVOKE',
        timestamp: '2025-09-20T17:30:00Z',
        scope: { purposes: ['Ride Booking', 'Location Tracking'] },
        proof: { noticeVersion: 'v1.8.0', noticeHash: 'sha256:def456...', interactionContext: { platform: 'Web' } }
    },
    {
        id: 'evt_003',
        consentId: 'con_003',
        principalId: 'usr_demo_001',
        action: 'UPDATE',
        timestamp: '2025-10-15T09:30:00Z',
        scope: { purposes: ['Banking Services', 'KYC Compliance'] },
        proof: { noticeVersion: 'v3.0.0', noticeHash: 'sha256:ghi789...', interactionContext: { platform: 'iOS' } }
    },
];

export const getMockConsentSummary = (): ConsentSummary => {
    const active = mockConsents.filter(c => c.status === 'GRANTED').length;
    const revoked = mockConsents.filter(c => c.status === 'REVOKED').length;
    const pending = mockConsents.filter(c => c.status === 'PENDING').length;

    return {
        totalConsents: mockConsents.length,
        activeConsents: active,
        revokedConsents: revoked,
        pendingRequests: pending,
        recentActivity: mockConsentEvents.slice(0, 5),
    };
};

export const getConsentById = (id: string): Consent | undefined => {
    return mockConsents.find(c => c.id === id);
};

export const getConsentsByStatus = (status: Consent['status']): Consent[] => {
    return mockConsents.filter(c => c.status === status);
};
