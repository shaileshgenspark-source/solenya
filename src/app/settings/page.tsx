'use client';

import { useState, useEffect } from 'react';
import { mockUser } from '@/data/mockUser';

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া' },
];

interface SettingItem {
  icon: string;
  label: string;
  value?: string;
  action: 'navigate' | 'toggle' | 'language';
  key?: string;
  isOn?: boolean;
}

interface SettingSection {
  section: string;
  items: SettingItem[];
}

export default function SettingsPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en');
  const [showLanguages, setShowLanguages] = useState(false);
  const [notifications, setNotifications] = useState({
    consent: true,
    breach: true,
    grievance: true,
    marketing: false,
    darkMode: true,
    biometric: true,
  });

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const settings: SettingSection[] = [
    {
      section: 'Profile',
      items: [
        { icon: '👤', label: 'Edit Profile', value: mockUser.name, action: 'navigate' },
        { icon: '📧', label: 'Email', value: mockUser.email, action: 'navigate' },
        { icon: '📱', label: 'Phone', value: mockUser.phone, action: 'navigate' },
        { icon: '🆔', label: 'Aadhaar', value: `XXXX-${mockUser.aadhaarMasked}`, action: 'navigate' },
      ]
    },
    {
      section: 'Preferences',
      items: [
        { icon: '🌐', label: 'Language', value: languages.find(l => l.code === selectedLang)?.native || 'English', action: 'language' },
        { icon: '🌙', label: 'Dark Mode', action: 'toggle', key: 'darkMode', isOn: notifications.darkMode },
      ]
    },
    {
      section: 'Notifications',
      items: [
        { icon: '🔔', label: 'Consent Updates', action: 'toggle', key: 'consent', isOn: notifications.consent },
        { icon: '🚨', label: 'Breach Alerts', action: 'toggle', key: 'breach', isOn: notifications.breach },
        { icon: '⚖️', label: 'Grievance Updates', action: 'toggle', key: 'grievance', isOn: notifications.grievance },
        { icon: '📢', label: 'Marketing', action: 'toggle', key: 'marketing', isOn: notifications.marketing },
      ]
    },
    {
      section: 'Security',
      items: [
        { icon: '🔐', label: 'Change PIN', action: 'navigate' },
        { icon: '👆', label: 'Biometric Lock', action: 'toggle', key: 'biometric', isOn: notifications.biometric },
        { icon: '🛡️', label: 'Two-Factor Auth', value: 'Enabled', action: 'navigate' },
      ]
    },
  ];

  const handleToggle = (key: string) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev]
    }));
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{
        opacity: isLoaded ? 1 : 0,
        transition: 'all 0.5s var(--ease-spring)',
      }}>
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage your preferences</p>
      </div>

      {/* Profile Card */}
      <div
        className="card"
        style={{
          marginBottom: 'var(--space-5)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.1s',
        }}
      >
        <div className="flex items-center gap-4">
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: 'var(--radius-full)',
            background: 'var(--gradient-strava)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.8rem',
            color: 'white',
            fontWeight: 700,
          }}>
            {mockUser.name.charAt(0)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)' }}>{mockUser.name}</div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>{mockUser.email}</div>
            <div className="flex gap-2" style={{ marginTop: 'var(--space-2)' }}>
              <span className="badge badge-success">Verified</span>
              <span className="badge badge-premium">MFA Enabled</span>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      {settings.map((section, sectionIndex) => (
        <div
          key={section.section}
          style={{
            marginBottom: 'var(--space-5)',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: `all 0.5s var(--ease-spring) ${0.15 + sectionIndex * 0.05}s`,
          }}
        >
          <h4 style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--text-tertiary)',
            marginBottom: 'var(--space-2)',
            paddingLeft: 'var(--space-1)',
          }}>
            {section.section}
          </h4>

          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {section.items.map((item, itemIndex) => (
              <div
                key={item.label}
                className="flex items-center gap-3"
                onClick={() => {
                  if (item.action === 'language') setShowLanguages(true);
                  if (item.action === 'toggle' && item.key) {
                    handleToggle(item.key);
                  }
                }}
                style={{
                  padding: 'var(--space-4)',
                  borderBottom: itemIndex < section.items.length - 1 ? '1px solid var(--border-primary)' : 'none',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                <span style={{ flex: 1, fontWeight: 500 }}>{item.label}</span>

                {item.action === 'toggle' ? (
                  <div
                    className={`toggle ${item.isOn ? 'active' : ''}`}
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : item.value ? (
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                    {item.value} →
                  </span>
                ) : (
                  <span style={{ color: 'var(--text-muted)' }}>→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* DPDP Compliance */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 210, 106, 0.1) 0%, rgba(46, 232, 158, 0.1) 100%)',
          border: '1px solid rgba(0, 210, 106, 0.3)',
          marginBottom: 'var(--space-5)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.35s',
        }}
      >
        <div className="flex items-center gap-3">
          <span style={{ fontSize: '1.5rem' }}>🛡️</span>
          <div>
            <span style={{ fontWeight: 600, color: 'var(--success-primary)' }}>DPDP Act 2023 Compliant</span>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
              Your rights are protected under Indian law
            </p>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.4s',
        }}
      >
        <h4 style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--danger-primary)',
          marginBottom: 'var(--space-2)',
          paddingLeft: 'var(--space-1)',
        }}>
          Danger Zone
        </h4>

        <div className="card" style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
          <div
            className="flex items-center gap-3"
            style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--border-primary)' }}
          >
            <span style={{ fontSize: '1.2rem' }}>📤</span>
            <span style={{ flex: 1, fontWeight: 500 }}>Export All Data</span>
            <span style={{ color: 'var(--text-muted)' }}>→</span>
          </div>
          <div
            className="flex items-center gap-3"
            style={{ padding: 'var(--space-4)', cursor: 'pointer' }}
          >
            <span style={{ fontSize: '1.2rem' }}>🗑️</span>
            <span style={{ flex: 1, fontWeight: 500, color: 'var(--danger-primary)' }}>Delete Account</span>
            <span style={{ color: 'var(--text-muted)' }}>→</span>
          </div>
        </div>
      </div>

      {/* Version */}
      <div style={{ textAlign: 'center', marginTop: 'var(--space-6)', color: 'var(--text-muted)', fontSize: 'var(--text-xs)' }}>
        Solenya v1.0.0 • Made with 🥒 in India
      </div>

      {/* Language Modal */}
      {showLanguages && (
        <div className="modal-overlay" onClick={() => setShowLanguages(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />
            <div style={{ padding: '0 var(--space-4) var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-2)' }}>Select Language</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)' }}>
                22 scheduled languages (Rule 3(2))
              </p>

              <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {languages.map((lang) => (
                  <div
                    key={lang.code}
                    className={`card ${selectedLang === lang.code ? 'card-strava' : ''}`}
                    onClick={() => {
                      setSelectedLang(lang.code);
                      setShowLanguages(false);
                    }}
                    style={{
                      textAlign: 'center',
                      padding: 'var(--space-3)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontSize: 'var(--text-lg)', fontWeight: 600 }}>{lang.native}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{lang.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}