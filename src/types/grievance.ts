// Grievance Types - Grievance Redressal (Sec 13, Rule 23)

export type GrievanceCategory = 'access' | 'correction' | 'erasure' | 'breach' | 'consent' | 'other';
export type GrievanceStatus = 'FILED' | 'ACKNOWLEDGED' | 'IN_PROGRESS' | 'RESOLVED' | 'ESCALATED' | 'CLOSED';
export type GrievancePriority = 'low' | 'medium' | 'high' | 'critical';

export interface Grievance {
    id: string;
    principalId: string;
    fiduciaryId: string;
    fiduciaryName: string;
    category: GrievanceCategory;
    subject: string;
    description: string;
    status: GrievanceStatus;
    priority: GrievancePriority;
    filedAt: string;
    acknowledgedAt?: string;
    deadlineAt: string;
    resolvedAt?: string;
    resolution?: string;
    attachments?: GrievanceAttachment[];
    timeline: GrievanceEvent[];
    escalatedToBoard?: boolean;
    boardCaseNumber?: string;
}

export interface GrievanceAttachment {
    id: string;
    filename: string;
    size: number;
    type: string;
    uploadedAt: string;
    url?: string;
}

export interface GrievanceEvent {
    id: string;
    type: 'created' | 'acknowledged' | 'updated' | 'response' | 'escalated' | 'resolved' | 'closed';
    description: string;
    timestamp: string;
    actor: 'principal' | 'fiduciary' | 'system' | 'board';
    attachments?: GrievanceAttachment[];
}

export interface GrievanceSummary {
    totalGrievances: number;
    pendingGrievances: number;
    resolvedGrievances: number;
    escalatedGrievances: number;
    averageResolutionDays: number;
}
