// User & Principal Types

export interface User {
    id: string;
    principalId: string;
    name: string;
    email: string;
    phone: string;
    avatar?: string;
    aadhaarLinked: boolean;
    aadhaarMasked?: string;
    language: string;
    createdAt: string;
    lastLoginAt: string;
    mfaEnabled: boolean;
    notificationsEnabled: boolean;
}

export interface UserSettings {
    userId: string;
    language: string;
    theme: 'dark' | 'light' | 'system';
    notifications: NotificationSettings;
    privacy: PrivacySettings;
}

export interface NotificationSettings {
    email: boolean;
    sms: boolean;
    push: boolean;
    consentChanges: boolean;
    dataRequests: boolean;
    grievanceUpdates: boolean;
    breachAlerts: boolean;
    weeklyDigest: boolean;
}

export interface PrivacySettings {
    showActivityStatus: boolean;
    allowAnalytics: boolean;
    dataRetentionDays: number;
}

export interface BreachNotification {
    id: string;
    fiduciaryId: string;
    fiduciaryName: string;
    breachType: 'unauthorized_access' | 'data_leak' | 'ransomware' | 'loss_of_access' | 'other';
    severity: 'low' | 'medium' | 'high' | 'critical';
    affectedDataTypes: string[];
    discoveredAt: string;
    notifiedAt: string;
    description: string;
    mitigationSteps: string[];
    recommendedActions: string[];
    isAcknowledged: boolean;
    acknowledgedAt?: string;
}
