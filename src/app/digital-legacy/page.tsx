'use client';

import { useState, useEffect } from 'react';
import { mockNominees } from '@/data/mockUser';
import { Nominee } from '@/types/nominee';

export default function DigitalLegacyPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [nominees] = useState(mockNominees);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedNominee, setSelectedNominee] = useState<Nominee | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const getStatusBadge = (status: Nominee['status']) => {
    switch (status) {
      case 'ACTIVE':
      case 'VERIFIED':
        return <span className="badge badge-success"><span className="status-dot active" /> Active</span>;
      case 'PENDING':
        return <span className="badge badge-warning"><span className="status-dot pending" /> Pending</span>;
      case 'REVOKED':
        return <span className="badge badge-danger"><span className="status-dot revoked" /> Revoked</span>;
      default:
        return null;
    }
  };

  const permissionIcons: Record<string, string> = {
    'access': '👁️',
    'correction': '✏️',
    'erasure': '🗑️',
    'withdrawal': '🔒',
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(-10px)',
        transition: 'all 0.5s var(--ease-spring)',
      }}>
        <h1 className="page-title">Digital Legacy</h1>
        <p className="page-subtitle">Nominate your data guardian (Section 14)</p>
      </div>

      {/* Info Card */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          marginBottom: 'var(--space-5)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.1s',
        }}
      >
        <div className="flex items-start gap-3">
          <span style={{ fontSize: '1.5rem' }}>👤</span>
          <div>
            <span style={{ fontWeight: 600 }}>Right to Nominate</span>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
              Designate someone to manage your data in case of death or incapacity
            </p>
          </div>
        </div>
      </div>

      {/* Add Button */}
      <button
        className="btn btn-primary full-width"
        style={{
          marginBottom: 'var(--space-5)',
          opacity: isLoaded ? 1 : 0,
          transition: 'all 0.5s var(--ease-spring) 0.15s',
        }}
        onClick={() => setShowAddModal(true)}
      >
        <span>➕</span> Add Nominee
      </button>

      {/* Nominees List */}
      <div>
        <h4 style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--text-tertiary)',
          marginBottom: 'var(--space-3)',
        }}>
          Your Nominees ({nominees.length})
        </h4>

        <div className="flex flex-col gap-3">
          {nominees.map((nominee, i) => (
            <div
              key={nominee.id}
              className="feed-card"
              onClick={() => setSelectedNominee(nominee)}
              style={{
                cursor: 'pointer',
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s var(--ease-spring) ${0.2 + i * 0.05}s`,
              }}
            >
              <div className="flex items-center gap-3">
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--gradient-premium)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.3rem',
                  color: 'white',
                  fontWeight: 700,
                }}>
                  {nominee.nomineeName.charAt(0)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="flex items-center gap-2">
                    <span style={{ fontWeight: 600 }}>{nominee.nomineeName}</span>
                    {getStatusBadge(nominee.status)}
                  </div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                    {nominee.relationship}
                  </div>
                  <div className="flex gap-1" style={{ marginTop: '4px' }}>
                    {nominee.permissions.slice(0, 3).map((perm) => (
                      <span key={perm} style={{ fontSize: '0.9rem' }}>
                        {permissionIcons[perm] || '📌'}
                      </span>
                    ))}
                    {nominee.permissions.length > 3 && (
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        +{nominee.permissions.length - 3}
                      </span>
                    )}
                  </div>
                </div>
                <span style={{ color: 'var(--text-muted)' }}>→</span>
              </div>
            </div>
          ))}
        </div>

        {nominees.length === 0 && (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-tertiary)', padding: 'var(--space-8)' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: 'var(--space-2)' }}>👤</span>
            No nominees added yet
          </div>
        )}
      </div>

      {/* Add Nominee Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />
            <div style={{ padding: '0 var(--space-4) var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Add Nominee</h3>

              <div style={{ marginBottom: 'var(--space-4)' }}>
                <label className="label">Full Name</label>
                <input type="text" className="input" placeholder="Enter nominee's full name" />
              </div>

              <div style={{ marginBottom: 'var(--space-4)' }}>
                <label className="label">Relationship</label>
                <select className="input">
                  <option value="">Select relationship</option>
                  <option value="spouse">Spouse</option>
                  <option value="parent">Parent</option>
                  <option value="sibling">Sibling</option>
                  <option value="child">Child</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div style={{ marginBottom: 'var(--space-4)' }}>
                <label className="label">Email</label>
                <input type="email" className="input" placeholder="nominee@email.com" />
              </div>

              <div style={{ marginBottom: 'var(--space-5)' }}>
                <label className="label">Permissions</label>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(permissionIcons).map(([perm, icon]) => (
                    <button key={perm} className="btn btn-secondary btn-sm">
                      {icon} {perm}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)}>
                  Add Nominee
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Nominee Detail Modal */}
      {selectedNominee && (
        <div className="modal-overlay" onClick={() => setSelectedNominee(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />
            <div style={{ padding: '0 var(--space-4) var(--space-6)' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-5)' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--gradient-premium)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  color: 'white',
                  fontWeight: 700,
                }}>
                  {selectedNominee.nomineeName.charAt(0)}
                </div>
                <div>
                  <h3 style={{ margin: 0 }}>{selectedNominee.nomineeName}</h3>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
                    {selectedNominee.relationship}
                  </div>
                </div>
              </div>

              <div className="card" style={{ marginBottom: 'var(--space-4)' }}>
                <h5 style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>Contact</h5>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', margin: 0 }}>
                  📧 {selectedNominee.nomineeEmail}<br />
                  📱 {selectedNominee.nomineePhone}
                </p>
              </div>

              <div className="card" style={{ marginBottom: 'var(--space-4)' }}>
                <h5 style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>Trigger Events</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedNominee.triggerEvents.map((event) => (
                    <span key={event} className="badge badge-warning">
                      {event === 'death' ? '💀 Death' : '🏥 Incapacity'}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
                <h5 style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>Permissions</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedNominee.permissions.map((perm) => (
                    <span key={perm} className="badge badge-premium">
                      {permissionIcons[perm]} {perm}
                    </span>
                  ))}
                </div>
              </div>

              <button
                className="btn btn-danger full-width"
                onClick={() => setSelectedNominee(null)}
              >
                Remove Nominee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}