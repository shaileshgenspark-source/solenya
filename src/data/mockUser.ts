// Mock User Data
import { User, BreachNotification } from '@/types/user';
import { Nominee } from '@/types/nominee';
import { Grievance } from '@/types/grievance';
import { DataRequest } from '@/types/dataRequest';

export const mockUser: User = {
    id: 'usr_demo_001',
    principalId: 'dp_ind_2024_001234',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@email.com',
    phone: '+91 98765 43210',
    avatar: undefined,
    aadhaarLinked: true,
    aadhaarMasked: '●●●● ●●●● 4321',
    language: 'en',
    createdAt: '2024-01-15T10:00:00Z',
    lastLoginAt: '2026-01-28T09:30:00Z',
    mfaEnabled: true,
    notificationsEnabled: true,
};

export const mockNominees: Nominee[] = [
    {
        id: 'nom_001',
        principalId: 'usr_demo_001',
        nomineeName: 'Priya Sharma',
        nomineeEmail: 'priya.sharma@email.com',
        nomineePhone: '+91 98765 12345',
        relationship: 'Spouse',
        triggerEvents: ['death', 'incapacity'],
        permissions: ['access', 'erasure', 'withdrawal'],
        status: 'VERIFIED',
        createdAt: '2025-06-20T14:00:00Z',
        verifiedAt: '2025-06-21T10:30:00Z',
        verificationMethod: 'email',
        notes: 'Primary Privacy Guardian',
    }
];

export const mockGrievances: Grievance[] = [
    {
        id: 'grv_001',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_flipkart_006',
        fiduciaryName: 'Flipkart',
        category: 'access',
        subject: 'Data Access Request Not Fulfilled',
        description: 'Requested access to my purchase history and personal data 45 days ago. Still waiting for response.',
        status: 'IN_PROGRESS',
        priority: 'medium',
        filedAt: '2025-12-10T10:00:00Z',
        acknowledgedAt: '2025-12-12T14:30:00Z',
        deadlineAt: '2026-03-10T10:00:00Z',
        timeline: [
            { id: 't1', type: 'created', description: 'Grievance filed', timestamp: '2025-12-10T10:00:00Z', actor: 'principal' },
            { id: 't2', type: 'acknowledged', description: 'Grievance acknowledged by Flipkart DPO', timestamp: '2025-12-12T14:30:00Z', actor: 'fiduciary' },
            { id: 't3', type: 'updated', description: 'Data compilation in progress', timestamp: '2025-12-20T09:00:00Z', actor: 'fiduciary' },
        ],
        escalatedToBoard: false,
    },
    {
        id: 'grv_002',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_spotify_013',
        fiduciaryName: 'Spotify India',
        category: 'erasure',
        subject: 'Account Deletion Request',
        description: 'Requested complete deletion of my account and all associated data.',
        status: 'RESOLVED',
        priority: 'low',
        filedAt: '2025-10-05T16:00:00Z',
        acknowledgedAt: '2025-10-06T09:00:00Z',
        deadlineAt: '2026-01-03T16:00:00Z',
        resolvedAt: '2025-10-25T11:00:00Z',
        resolution: 'Account and all personal data have been permanently deleted from our systems.',
        timeline: [
            { id: 't1', type: 'created', description: 'Deletion request filed', timestamp: '2025-10-05T16:00:00Z', actor: 'principal' },
            { id: 't2', type: 'acknowledged', description: 'Request acknowledged', timestamp: '2025-10-06T09:00:00Z', actor: 'fiduciary' },
            { id: 't3', type: 'resolved', description: 'Data deletion completed', timestamp: '2025-10-25T11:00:00Z', actor: 'fiduciary' },
        ],
        escalatedToBoard: false,
    }
];

export const mockDataRequests: DataRequest[] = [
    {
        id: 'req_001',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_amazon_005',
        fiduciaryName: 'Amazon India',
        type: 'access',
        status: 'READY',
        requestedAt: '2026-01-20T10:00:00Z',
        processedAt: '2026-01-25T14:00:00Z',
        expiresAt: '2026-02-25T14:00:00Z',
        downloadUrl: '#',
        format: 'json',
        dataCategories: ['Purchase History', 'Browsing Data', 'Saved Addresses', 'Payment Methods'],
        estimatedSize: '12.5 MB',
    },
    {
        id: 'req_002',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_hdfc_003',
        fiduciaryName: 'HDFC Bank',
        type: 'access',
        status: 'PROCESSING',
        requestedAt: '2026-01-26T11:30:00Z',
        format: 'pdf',
        dataCategories: ['Account Statements', 'Transaction History', 'KYC Documents'],
        estimatedSize: '~25 MB',
    },
    {
        id: 'req_003',
        principalId: 'usr_demo_001',
        fiduciaryId: 'fid_swiggy_001',
        fiduciaryName: 'Swiggy',
        type: 'access',
        status: 'DOWNLOADED',
        requestedAt: '2025-12-15T09:00:00Z',
        processedAt: '2025-12-18T16:00:00Z',
        format: 'json',
        dataCategories: ['Order History', 'Saved Addresses', 'Preferences'],
        estimatedSize: '3.2 MB',
    }
];

export const mockBreachNotifications: BreachNotification[] = [
    {
        id: 'breach_001',
        fiduciaryId: 'fid_pharmeasy_015',
        fiduciaryName: 'PharmEasy',
        breachType: 'unauthorized_access',
        severity: 'medium',
        affectedDataTypes: ['Email Address', 'Phone Number', 'Order History'],
        discoveredAt: '2025-11-15T03:00:00Z',
        notifiedAt: '2025-11-16T10:00:00Z',
        description: 'We detected unauthorized access to a subset of user data. Immediate containment measures were taken.',
        mitigationSteps: [
            'Affected systems isolated and secured',
            'All user sessions invalidated',
            'Enhanced monitoring deployed',
            'Reported to DPBI as required by Sec 8(6)'
        ],
        recommendedActions: [
            'Change your password if you use the same password elsewhere',
            'Monitor your email for suspicious activity',
            'Enable two-factor authentication'
        ],
        isAcknowledged: true,
        acknowledgedAt: '2025-11-16T12:30:00Z',
    }
];
