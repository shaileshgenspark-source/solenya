// Data Request Types - Right to Access (Sec 11)

export type DataRequestType = 'access' | 'portability' | 'deletion';
export type DataRequestStatus = 'PENDING' | 'PROCESSING' | 'READY' | 'DOWNLOADED' | 'EXPIRED' | 'FAILED';
export type DataFormat = 'json' | 'csv' | 'pdf';

export interface DataRequest {
    id: string;
    principalId: string;
    fiduciaryId: string;
    fiduciaryName: string;
    type: DataRequestType;
    status: DataRequestStatus;
    requestedAt: string;
    processedAt?: string;
    expiresAt?: string;
    downloadUrl?: string;
    format: DataFormat;
    dataCategories: string[];
    estimatedSize?: string;
    error?: string;
}

export interface DataSummary {
    fiduciaryId: string;
    fiduciaryName: string;
    categories: DataCategory[];
    sharedWith: SharedRecipient[];
    collectedAt: string;
    lastUpdated: string;
}

export interface DataCategory {
    name: string;
    description: string;
    dataPoints: number;
    lastAccessed?: string;
}

export interface SharedRecipient {
    id: string;
    name: string;
    type: 'processor' | 'fiduciary';
    purpose: string;
    sharedSince: string;
}

export interface DataRequestSummary {
    totalRequests: number;
    pendingRequests: number;
    completedRequests: number;
    downloadableRequests: number;
}
