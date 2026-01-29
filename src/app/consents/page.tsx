'use client';

import { useState, useEffect } from 'react';
import SwipeCard from '@/components/ui/SwipeCard';
import { mockConsents } from '@/data/mockConsents';
import { Consent } from '@/types/consent';

type FilterStatus = 'all' | 'GRANTED' | 'REVOKED' | 'PENDING';

export default function ConsentsPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [selectedConsent, setSelectedConsent] = useState<Consent | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const filteredConsents = filter === 'all'
    ? mockConsents
    : mockConsents.filter(c => c.status === filter);

  const statusCounts = {
    all: mockConsents.length,
    GRANTED: mockConsents.filter(c => c.status === 'GRANTED').length,
    REVOKED: mockConsents.filter(c => c.status === 'REVOKED').length,
    PENDING: mockConsents.filter(c => c.status === 'PENDING').length,
  };

  const getStatusBadge = (status: Consent['status']) => {
    switch (status) {
      case 'GRANTED':
        return <span className="badge badge-success"><span className="status-dot active" /> Active</span>;
      case 'REVOKED':
        return <span className="badge badge-danger"><span className="status-dot revoked" /> Revoked</span>;
      case 'PENDING':
        return <span className="badge badge-warning"><span className="status-dot pending" /> Pending</span>;
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(-10px)',
        transition: 'all 0.5s var(--ease-spring)',
      }}>
        <h1 className="page-title">Consents</h1>
        <p className="page-subtitle">Manage your data permissions</p>
      </div>

      {/* Filter Pills */}
      <div
        className="flex gap-2"
        style={{
          marginBottom: 'var(--space-4)',
          overflowX: 'auto',
          paddingBottom: 'var(--space-2)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.1s',
        }}
      >
        {(['all', 'GRANTED', 'REVOKED', 'PENDING'] as FilterStatus[]).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`btn ${filter === status ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              whiteSpace: 'nowrap',
              fontSize: 'var(--text-xs)',
              padding: 'var(--space-2) var(--space-4)',
            }}
          >
            {status === 'all' ? 'All' : status.charAt(0) + status.slice(1).toLowerCase()} ({statusCounts[status]})
          </button>
        ))}
      </div>

      {/* Hint */}
      <div style={{
        fontSize: 'var(--text-xs)',
        color: 'var(--text-muted)',
        marginBottom: 'var(--space-3)',
        textAlign: 'center',
        opacity: isLoaded ? 1 : 0,
        transition: 'all 0.5s var(--ease-spring) 0.15s',
      }}>
        ← Swipe to revoke • Tap to view →
      </div>

      {/* Consent Cards */}
      <div className="flex flex-col gap-3">
        {filteredConsents.map((consent, i) => (
          <div
            key={consent.id}
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.5s var(--ease-spring) ${0.2 + i * 0.05}s`,
            }}
          >
            <SwipeCard
              onSwipeLeft={() => {
                if (consent.status === 'GRANTED') {
                  alert(`Revoking consent for ${consent.fiduciaryName}`);
                }
              }}
              onSwipeRight={() => setSelectedConsent(consent)}
              leftAction={{ icon: '❌', label: 'Revoke' }}
              rightAction={{ icon: '👁️', label: 'View' }}
            >
              <div
                className="card"
                style={{ margin: 0, borderRadius: 0 }}
                onClick={() => setSelectedConsent(consent)}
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
                    fontSize: '1.5rem',
                    flexShrink: 0,
                  }}>
                    {consent.fiduciaryLogo}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="flex items-center gap-2" style={{ marginBottom: '2px' }}>
                      <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }} className="truncate">
                        {consent.fiduciaryName}
                      </span>
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                      {consent.purposes.length} purposes • {consent.dataTypes.length} data types
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {getStatusBadge(consent.status)}
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                      {formatDate(consent.lastUpdated)}
                    </span>
                  </div>
                </div>
              </div>
            </SwipeCard>
          </div>
        ))}
      </div>

      {/* Consent Detail Modal */}
      {selectedConsent && (
        <div className="modal-overlay" onClick={() => setSelectedConsent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />

            <div style={{ padding: '0 var(--space-4) var(--space-6)' }}>
              {/* Header */}
              <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-elevated)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.8rem',
                }}>
                  {selectedConsent.fiduciaryLogo}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ marginBottom: '2px' }}>{selectedConsent.fiduciaryName}</h3>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                    {selectedConsent.fiduciaryCategory}
                  </div>
                </div>
                {getStatusBadge(selectedConsent.status)}
              </div>

              {/* Purposes */}
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <h5 style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)', color: 'var(--text-secondary)' }}>
                  Purposes ({selectedConsent.purposes.length})
                </h5>
                <div className="flex flex-col gap-2">
                  {selectedConsent.purposes.map((purpose) => (
                    <div key={purpose.id} className="card" style={{ padding: 'var(--space-3)' }}>
                      <div className="flex items-center justify-between">
                        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{purpose.name}</span>
                        {purpose.isRequired && <span className="badge badge-strava">Required</span>}
                      </div>
                      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', margin: '4px 0 0' }}>
                        {purpose.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Data Types */}
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <h5 style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)', color: 'var(--text-secondary)' }}>
                  Data Collected
                </h5>
                <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                  {selectedConsent.dataTypes.map((type) => (
                    <span key={type} className="badge badge-neutral">{type}</span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              {selectedConsent.status === 'GRANTED' && (
                <div className="flex gap-3">
                  <button
                    className="btn btn-danger"
                    style={{ flex: 1 }}
                    onClick={() => {
                      alert('Consent revoked');
                      setSelectedConsent(null);
                    }}
                  >
                    Revoke Consent
                  </button>
                  <button className="btn btn-secondary" style={{ flex: 1 }}>
                    Download
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}