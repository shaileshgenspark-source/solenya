'use client';

import { useState, useEffect } from 'react';
import StatCard from '@/components/ui/StatCard';
import FeedItem from '@/components/ui/FeedItem';
import { mockDataRequests } from '@/data/mockUser';
import { DataRequest } from '@/types/dataRequest';

export default function DataRequestsPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<DataRequest | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const stats = {
    total: mockDataRequests.length,
    ready: mockDataRequests.filter(r => r.status === 'READY').length,
    pending: mockDataRequests.filter(r => r.status === 'PROCESSING').length,
  };

  const getStatusBadge = (status: DataRequest['status']) => {
    switch (status) {
      case 'READY':
        return { text: 'Ready', variant: 'success' as const };
      case 'PROCESSING':
        return { text: 'Processing', variant: 'strava' as const };
      case 'PENDING':
        return { text: 'Pending', variant: 'warning' as const };
      case 'EXPIRED':
        return { text: 'Expired', variant: 'danger' as const };
      default:
        return { text: status, variant: 'neutral' as const };
    }
  };

  const getTypeIcon = (type: DataRequest['type']) => {
    switch (type) {
      case 'access': return '📋';
      case 'portability': return '📥';
      case 'deletion': return '🗑️';
      default: return '📌';
    }
  };

  const requestTypes = [
    { type: 'access', icon: '📋', label: 'View Data', desc: 'Request a summary of your data' },
    { type: 'portability', icon: '📥', label: 'Download', desc: 'Export your data' },
    { type: 'deletion', icon: '🗑️', label: 'Delete', desc: 'Erase your data (Right to Erasure)' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{
        opacity: isLoaded ? 1 : 0,
        transition: 'all 0.5s var(--ease-spring)',
      }}>
        <h1 className="page-title">Data Requests</h1>
        <p className="page-subtitle">Right to Access (Section 11)</p>
      </div>

      {/* Stats */}
      <div
        className="hero-stats"
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          marginBottom: 'var(--space-5)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.1s',
        }}
      >
        <StatCard value={stats.total} label="Total" icon="📊" color="premium" />
        <StatCard value={stats.ready} label="Ready" icon="✅" color="success" />
        <StatCard value={stats.pending} label="Pending" icon="⏳" color="strava" />
      </div>

      {/* New Request Button */}
      <button
        className="btn btn-primary full-width"
        style={{
          marginBottom: 'var(--space-5)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.15s',
        }}
        onClick={() => setShowNewRequest(true)}
      >
        <span>➕</span> New Data Request
      </button>

      {/* Requests List */}
      <div style={{
        opacity: isLoaded ? 1 : 0,
        transition: 'all 0.5s var(--ease-spring) 0.2s',
      }}>
        <h4 style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--text-tertiary)',
          marginBottom: 'var(--space-3)',
        }}>
          Your Requests
        </h4>

        {mockDataRequests.map((request, i) => (
          <div
            key={request.id}
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.5s var(--ease-spring) ${0.25 + i * 0.05}s`,
            }}
          >
            <FeedItem
              icon={getTypeIcon(request.type)}
              title={request.fiduciaryName}
              subtitle={`${request.type} request • ${request.format.toUpperCase()}`}
              timestamp={new Date(request.requestedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
              badge={getStatusBadge(request.status)}
              onClick={() => setSelectedRequest(request)}
            />
          </div>
        ))}

        {mockDataRequests.length === 0 && (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-tertiary)', padding: 'var(--space-8)' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: 'var(--space-2)' }}>📥</span>
            No data requests yet
          </div>
        )}
      </div>

      {/* New Request Modal */}
      {showNewRequest && (
        <div className="modal-overlay" onClick={() => setShowNewRequest(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />
            <div style={{ padding: '0 var(--space-4) var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>New Data Request</h3>

              <div style={{ marginBottom: 'var(--space-4)' }}>
                <label className="label">Request Type</label>
                <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  {requestTypes.map((rt) => (
                    <div key={rt.type} className="card" style={{ textAlign: 'center', padding: 'var(--space-3)', cursor: 'pointer' }}>
                      <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '4px' }}>{rt.icon}</span>
                      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{rt.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 'var(--space-4)' }}>
                <label className="label">Select App</label>
                <select className="input">
                  <option value="">Choose a data fiduciary</option>
                  <option value="amazon">Amazon India</option>
                  <option value="flipkart">Flipkart</option>
                  <option value="uber">Uber India</option>
                  <option value="zomato">Zomato</option>
                  <option value="spotify">Spotify India</option>
                </select>
              </div>

              <div style={{ marginBottom: 'var(--space-5)' }}>
                <label className="label">Format</label>
                <div className="flex gap-2">
                  <button className="btn btn-primary btn-sm">JSON</button>
                  <button className="btn btn-secondary btn-sm">PDF</button>
                  <button className="btn btn-secondary btn-sm">CSV</button>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowNewRequest(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setShowNewRequest(false)}>
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Request Detail Modal */}
      {selectedRequest && (
        <div className="modal-overlay" onClick={() => setSelectedRequest(null)}>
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
                  {getTypeIcon(selectedRequest.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{selectedRequest.fiduciaryName}</h4>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                    {selectedRequest.type} Request
                  </span>
                </div>
                <span className={`badge badge-${getStatusBadge(selectedRequest.status).variant}`}>
                  {getStatusBadge(selectedRequest.status).text}
                </span>
              </div>

              <div className="card" style={{ marginBottom: 'var(--space-4)' }}>
                <div className="flex justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                  <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>Request ID</span>
                  <span style={{ fontSize: 'var(--text-sm)', fontFamily: 'monospace' }}>{selectedRequest.id}</span>
                </div>
                <div className="flex justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                  <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>Submitted</span>
                  <span style={{ fontSize: 'var(--text-sm)' }}>{new Date(selectedRequest.requestedAt).toLocaleDateString('en-IN')}</span>
                </div>
                <div className="flex justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                  <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>Format</span>
                  <span style={{ fontSize: 'var(--text-sm)' }}>{selectedRequest.format.toUpperCase()}</span>
                </div>
                {selectedRequest.estimatedSize && (
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>Size</span>
                    <span style={{ fontSize: 'var(--text-sm)' }}>{selectedRequest.estimatedSize}</span>
                  </div>
                )}
              </div>

              {selectedRequest.dataCategories && (
                <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
                  <h5 style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>Data Categories</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedRequest.dataCategories.map((cat) => (
                      <span key={cat} className="badge badge-neutral">{cat}</span>
                    ))}
                  </div>
                </div>
              )}

              {selectedRequest.status === 'READY' && (
                <button className="btn btn-success full-width">
                  📥 Download Data
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}