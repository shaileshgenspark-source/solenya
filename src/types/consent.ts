// Consent Types - DPDP Act 2023 Compliant

export type ConsentStatus = 'GRANTED' | 'REVOKED' | 'PENDING' | 'EXPIRED';

export interface ConsentPurpose {
    id: string;
    name: string;
    description: string;
    isRequired: boolean;
}

export interface ConsentArtifact {
    version: string;
    cmId: string;
    principalId: string;
    fiduciaryId: string;
    consentDetail: {
        purposes: string[];
        dataTypes: string[];
        validFrom: string;
        validTo: string;
    };
    signatures: {
        principalSignature: string;
        cmDigitalSeal: string;
    };
    proof: {
        noticeVersion: string;
        noticeHash: string;
        timestamp: string;
    };
}

export interface Consent {
    id: string;
    principalId: string;
    fiduciaryId: string;
    fiduciaryName: string;
    fiduciaryLogo?: string;
    fiduciaryCategory: string;
    status: ConsentStatus;
    purposes: ConsentPurpose[];
    dataTypes: string[];
    grantedAt: string;
    validUntil: string;
    lastUpdated: string;
    consentArtifact?: ConsentArtifact;
    revocationReason?: string;
    revocationAcknowledged?: boolean;
}

export interface DataFiduciary {
    id: string;
    name: string;
    logo?: string;
    category: string;
    description: string;
    website: string;
    dpoEmail: string;
    dpoPhone?: string;
    isSignificant: boolean;
    registrationDate: string;
    lastAuditDate?: string;
}

export interface ConsentEvent {
    id: string;
    consentId: string;
    principalId: string;
    action: 'GRANT' | 'REVOKE' | 'UPDATE' | 'EXPIRE';
    timestamp: string;
    scope: {
        purposes: string[];
        validUntil?: string;
    };
    proof: {
        noticeVersion: string;
        noticeHash: string;
        interactionContext: {
            ipAddress?: string;
            userAgent?: string;
            platform?: string;
        };
    };
}

export interface ConsentSummary {
    totalConsents: number;
    activeConsents: number;
    revokedConsents: number;
    pendingRequests: number;
    recentActivity: ConsentEvent[];
}
