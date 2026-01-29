'use client';

import { useState, useEffect } from 'react';
import { mockGrievances } from '@/data/mockUser';
import { Grievance } from '@/types/grievance';

export default function GrievancesPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showNewGrievance, setShowNewGrievance] = useState(false);
  const [selectedGrievance, setSelectedGrievance] = useState<Grievance | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const getStatusBadge = (status: Grievance['status']) => {
    switch (status) {
      case 'RESOLVED':
      case 'CLOSED':
        return { text: 'Resolved', variant: 'success' as const };
      case 'IN_PROGRESS':
        return { text: 'In Progress', variant: 'strava' as const };
      case 'FILED':
      case 'ACKNOWLEDGED':
        return { text: 'Pending', variant: 'warning' as const };
      case 'ESCALATED':
        return { text: 'Escalated', variant: 'danger' as const };
      default:
        return { text: status, variant: 'neutral' as const };
    }
  };

  const getDaysRemaining = (filedAt: string) => {
    const filed = new Date(filedAt);
    const deadline = new Date(filed.getTime() + 90 * 24 * 60 * 60 * 1000);
    const now = new Date();
    const remaining = Math.ceil((deadline.getTime() - now.getTime()) / (24 * 60 * 60 * 1000));
    return remaining;
  };

  const categories = [
    { id: 'access', icon: '📋', label: 'Data Access' },
    { id: 'correction', icon: '✏️', label: 'Data Correction' },
    { id: 'erasure', icon: '🗑️', label: 'Data Deletion' },
    { id: 'consent', icon: '🔒', label: 'Consent Issue' },
    { id: 'breach', icon: '🚨', label: 'Data Breach' },
    { id: 'other', icon: '📌', label: 'Other' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{
        opacity: isLoaded ? 1 : 0,
        transition: 'all 0.5s var(--ease-spring)',
      }}>
        <h1 className="page-title">Grievances</h1>
        <p className="page-subtitle">90-day resolution (Section 13)</p>
      </div>

      {/* 90 Day Banner */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, rgba(252, 76, 2, 0.1) 0%, rgba(255, 107, 53, 0.1) 100%)',
          border: '1px solid rgba(252, 76, 2, 0.3)',
          marginBottom: 'var(--space-5)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.1s',
        }}
      >
        <div className="flex items-center gap-3">
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: 'var(--radius-full)',
            background: 'var(--gradient-strava)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.3rem',
            fontWeight: 800,
            color: 'white',
          }}>
            90
          </div>
          <div>
            <span style={{ fontWeight: 600, color: 'var(--strava-orange)' }}>90-Day Resolution Guarantee</span>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
              Under Rule 23, grievances must be resolved within 90 days
            </p>
          </div>
        </div>
      </div>

      {/* File Grievance Button */}
      <button
        className="btn btn-primary full-width"
        style={{
          marginBottom: 'var(--space-5)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.15s',
        }}
        onClick={() => setShowNewGrievance(true)}
      >
        <span>⚖️</span> File New Grievance
      </button>

      {/* Grievances List */}
      <div style={{
        opacity: isLoaded ? 1 : 0,
        transition: 'all 0.5s var(--ease-spring) 0.2s',
      }}>
        <h4 style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--text-tertiary)',
          marginBottom: 'var(--space-3)',
        }}>
          Your Grievances ({mockGrievances.length})
        </h4>

        {mockGrievances.map((grievance, i) => {
          const daysRemaining = getDaysRemaining(grievance.filedAt);

          return (
            <div
              key={grievance.id}
              style={{
                marginBottom: 'var(--space-3)',
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s var(--ease-spring) ${0.25 + i * 0.05}s`,
              }}
            >
              <div
                className="feed-card"
                onClick={() => setSelectedGrievance(grievance)}
                style={{ cursor: 'pointer' }}
              >
                <div className="flex items-center gap-3">
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--bg-elevated)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.3rem',
                  }}>
                    ⚖️
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="flex items-center gap-2">
                      <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }} className="truncate">
                        {grievance.fiduciaryName}
                      </span>
                      <span className={`badge badge-${getStatusBadge(grievance.status).variant}`}>
                        {getStatusBadge(grievance.status).text}
                      </span>
                    </div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                      {grievance.category}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    {grievance.status !== 'RESOLVED' && grievance.status !== 'CLOSED' && (
                      <span style={{
                        fontSize: 'var(--text-sm)',
                        fontWeight: 600,
                        color: daysRemaining < 15 ? 'var(--danger-primary)' : 'var(--strava-orange)'
                      }}>
                        {daysRemaining}d left
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {mockGrievances.length === 0 && (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-tertiary)', padding: 'var(--space-8)' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: 'var(--space-2)' }}>⚖️</span>
            No grievances filed
          </div>
        )}
      </div>

      {/* Escalation Info */}
      <div
        className="card"
        style={{
          marginTop: 'var(--space-5)',
          background: 'var(--bg-elevated)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.3s',
        }}
      >
        <div className="flex items-center gap-3">
          <span style={{ fontSize: '1.5rem' }}>🏛️</span>
          <div>
            <span style={{ fontWeight: 600 }}>Data Protection Board of India</span>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', margin: '2px 0 0' }}>
              If unresolved in 90 days, escalate to DPBI
            </p>
          </div>
        </div>
      </div>

      {/* New Grievance Modal */}
      {showNewGrievance && (
        <div className="modal-overlay" onClick={() => setShowNewGrievance(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />
            <div style={{ padding: '0 var(--space-4) var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>File Grievance</h3>

              <div style={{ marginBottom: 'var(--space-4)' }}>
                <label className="label">Category</label>
                <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                  {categories.map((cat) => (
                    <div key={cat.id} className="card" style={{ textAlign: 'center', padding: 'var(--space-3)', cursor: 'pointer' }}>
                      <span style={{ fontSize: '1.3rem', display: 'block', marginBottom: '4px' }}>{cat.icon}</span>
                      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 500 }}>{cat.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 'var(--space-4)' }}>
                <label className="label">Against</label>
                <select className="input">
                  <option value="">Select data fiduciary</option>
                  <option value="amazon">Amazon India</option>
                  <option value="flipkart">Flipkart</option>
                  <option value="uber">Uber India</option>
                </select>
              </div>

              <div style={{ marginBottom: 'var(--space-5)' }}>
                <label className="label">Description</label>
                <textarea
                  className="input"
                  rows={4}
                  placeholder="Describe your grievance in detail..."
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div className="flex gap-3">
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowNewGrievance(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setShowNewGrievance(false)}>
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grievance Detail Modal */}
      {selectedGrievance && (
        <div className="modal-overlay" onClick={() => setSelectedGrievance(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />
            <div style={{ padding: '0 var(--space-4) var(--space-6)' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-elevated)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                }}>
                  ⚖️
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{selectedGrievance.fiduciaryName}</h4>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                    {selectedGrievance.category}
                  </span>
                </div>
                <span className={`badge badge-${getStatusBadge(selectedGrievance.status).variant}`}>
                  {getStatusBadge(selectedGrievance.status).text}
                </span>
              </div>

              <div className="card" style={{ marginBottom: 'var(--space-4)' }}>
                <h5 style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)', color: 'var(--text-secondary)' }}>
                  Description
                </h5>
                <p style={{ fontSize: 'var(--text-sm)', margin: 0 }}>{selectedGrievance.description}</p>
              </div>

              {/* Timeline */}
              <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
                <h5 style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)', color: 'var(--text-secondary)' }}>
                  Timeline
                </h5>
                {selectedGrievance.timeline?.map((event, i) => (
                  <div key={event.id} className="flex gap-3" style={{ marginBottom: 'var(--space-3)' }}>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: i === 0 ? 'var(--strava-orange)' : 'var(--text-muted)',
                      marginTop: '6px',
                    }} />
                    <div>
                      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{event.description}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        {new Date(event.timestamp).toLocaleDateString('en-IN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {selectedGrievance.status !== 'RESOLVED' && selectedGrievance.status !== 'CLOSED' && (
                <button className="btn btn-danger full-width">
                  🏛️ Escalate to DPBI
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}