// Nominee Types - Digital Legacy / Right to Nominate (Sec 14)

export type TriggerEvent = 'death' | 'incapacity';
export type NomineePermission = 'access' | 'correction' | 'erasure' | 'withdrawal';
export type NomineeStatus = 'PENDING' | 'VERIFIED' | 'ACTIVE' | 'REVOKED';

export interface Nominee {
    id: string;
    principalId: string;
    nomineeName: string;
    nomineeEmail: string;
    nomineePhone: string;
    relationship: string;
    triggerEvents: TriggerEvent[];
    permissions: NomineePermission[];
    status: NomineeStatus;
    createdAt: string;
    verifiedAt?: string;
    expiresAt?: string;
    verificationMethod?: 'email' | 'phone' | 'aadhaar';
    notes?: string;
}

export interface NomineeVerification {
    nomineeId: string;
    verificationType: 'identity' | 'trigger_event';
    documentType?: string;
    documentNumber?: string;
    verifiedAt: string;
    verifiedBy?: string;
}

export interface DigitalLegacySettings {
    principalId: string;
    hasActiveNominee: boolean;
    primaryNomineeId?: string;
    lastUpdated: string;
    reminderEnabled: boolean;
    reminderFrequency: 'monthly' | 'quarterly' | 'yearly';
    nextReminderDate?: string;
}
