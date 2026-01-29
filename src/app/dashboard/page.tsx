'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import StatCard from '@/components/ui/StatCard';
import ProgressRing from '@/components/ui/ProgressRing';
import FeedItem from '@/components/ui/FeedItem';
import { mockConsents, getMockConsentSummary } from '@/data/mockConsents';
import { mockGrievances, mockDataRequests } from '@/data/mockUser';

export default function DashboardPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const summary = getMockConsentSummary();
  const activeConsents = mockConsents.filter(c => c.status === 'GRANTED');

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const recentActivity = [
    { icon: '✅', title: 'Uber India', subtitle: 'Consent granted', timestamp: '2h ago', badge: { text: 'Active', variant: 'success' as const } },
    { icon: '📥', title: 'Amazon India', subtitle: 'Data ready for download', timestamp: '1d ago', badge: { text: 'Ready', variant: 'strava' as const } },
    { icon: '❌', title: 'Ola Cabs', subtitle: 'Consent revoked', timestamp: '3d ago', badge: { text: 'Revoked', variant: 'danger' as const } },
    { icon: '⚖️', title: 'Spotify India', subtitle: 'Grievance resolved', timestamp: '1w ago', badge: { text: 'Resolved', variant: 'success' as const } },
  ];

  return (
    <div>
      {/* Welcome Section */}
      <div
        className="page-header"
        style={{
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(-10px)',
          transition: 'all 0.5s var(--ease-spring)',
        }}
      >
        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: '4px' }}>
          Good afternoon, Rahul 👋
        </div>
        <h1 className="page-title">Privacy Dashboard</h1>
      </div>

      {/* Privacy Score Card */}
      <div
        className="card card-strava"
        style={{
          marginBottom: 'var(--space-6)',
          padding: 'var(--space-6)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-5)',
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.6s var(--ease-spring) 0.1s',
        }}
      >
        <ProgressRing progress={80} size={100} strokeWidth={8} color="success">
          <div style={{
            fontSize: 'var(--text-2xl)',
            fontWeight: 800,
            color: 'var(--success-primary)',
          }}>
            80%
          </div>
        </ProgressRing>
        <div>
          <div style={{
            fontSize: 'var(--text-lg)',
            fontWeight: 700,
            marginBottom: '4px',
          }}>
            Privacy Health Score
          </div>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
            Great job! Your privacy is well protected.
          </div>
          <div className="flex gap-2" style={{ marginTop: 'var(--space-2)' }}>
            <span className="badge badge-success">DPDP Compliant</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div
        className="hero-stats"
        style={{
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.6s var(--ease-spring) 0.2s',
        }}
      >
        <StatCard
          value={summary.activeConsents}
          label="Active Consents"
          icon="✅"
          color="success"
        />
        <StatCard
          value={mockDataRequests.filter(r => r.status === 'READY').length}
          label="Data Ready"
          icon="📥"
          color="strava"
        />
        <StatCard
          value={mockGrievances.filter(g => g.status !== 'RESOLVED').length}
          label="Open Grievances"
          icon="⚖️"
          color="warning"
        />
        <StatCard
          value={0}
          label="Breach Alerts"
          icon="🚨"
          color="danger"
        />
      </div>

      {/* Kill Switch Banner */}
      <Link href="/kill-switch" style={{ textDecoration: 'none' }}>
        <div
          className="card"
          style={{
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(252, 76, 2, 0.1) 100%)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            marginBottom: 'var(--space-6)',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s var(--ease-spring) 0.3s',
          }}
        >
          <div className="flex items-center gap-4">
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--gradient-danger)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              flexShrink: 0,
              animation: 'pulse 2s infinite',
            }}>
              🔴
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, marginBottom: '2px' }}>Kill Switch Ready</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                Revoke all {activeConsents.length} consents instantly
              </div>
            </div>
            <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>→</span>
          </div>
        </div>
      </Link>

      {/* Recent Activity */}
      <div style={{
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.6s var(--ease-spring) 0.4s',
      }}>
        <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-4)' }}>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>Recent Activity</h3>
          <Link href="/consents" style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--strava-orange)',
            textDecoration: 'none',
          }}>
            View All
          </Link>
        </div>

        {recentActivity.map((activity, i) => (
          <FeedItem
            key={i}
            icon={activity.icon}
            title={activity.title}
            subtitle={activity.subtitle}
            timestamp={activity.timestamp}
            badge={activity.badge}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{
        marginTop: 'var(--space-6)',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.6s var(--ease-spring) 0.5s',
      }}>
        <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
          Quick Actions
        </h3>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          <Link href="/data-requests" className="card" style={{
            textDecoration: 'none',
            textAlign: 'center',
            padding: 'var(--space-5)',
          }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: 'var(--space-2)' }}>📥</span>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Request Data</span>
          </Link>
          <Link href="/digital-legacy" className="card" style={{
            textDecoration: 'none',
            textAlign: 'center',
            padding: 'var(--space-5)',
          }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: 'var(--space-2)' }}>👤</span>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Manage Legacy</span>
          </Link>
          <Link href="/grievances" className="card" style={{
            textDecoration: 'none',
            textAlign: 'center',
            padding: 'var(--space-5)',
          }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: 'var(--space-2)' }}>⚖️</span>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>File Grievance</span>
          </Link>
          <Link href="/settings" className="card" style={{
            textDecoration: 'none',
            textAlign: 'center',
            padding: 'var(--space-5)',
          }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: 'var(--space-2)' }}>⚙️</span>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Settings</span>
          </Link>
        </div>
      </div>
    </div>
  );
}