'use client';

import { useState, useEffect } from 'react';
import Confetti from '@/components/animations/Confetti';
import { mockConsents } from '@/data/mockConsents';

export default function KillSwitchPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionComplete, setExecutionComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const activeConsents = mockConsents.filter(c => c.status === 'GRANTED');

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const executeKillSwitch = async () => {
    setShowConfirmation(false);
    setIsExecuting(true);

    for (let i = 0; i <= activeConsents.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 400));
      setProgress((i / activeConsents.length) * 100);
    }

    setIsExecuting(false);
    setExecutionComplete(true);
    setShowConfetti(true);

    // Vibration feedback if available
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100, 50, 200]);
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <Confetti show={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Header */}
      <div style={{
        padding: 'var(--space-6) 0 var(--space-8)',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(-10px)',
        transition: 'all 0.5s var(--ease-spring)',
      }}>
        <h1 className="page-title">Kill Switch</h1>
        <p className="page-subtitle">Emergency consent withdrawal</p>
      </div>

      {!executionComplete ? (
        <>
          {/* Big Kill Switch Button */}
          <div style={{
            marginBottom: 'var(--space-8)',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(0.8)',
            transition: 'all 0.6s var(--ease-spring) 0.1s',
          }}>
            <button
              onClick={() => setShowConfirmation(true)}
              disabled={isExecuting}
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                background: isExecuting
                  ? 'var(--bg-elevated)'
                  : 'var(--gradient-danger)',
                border: 'none',
                cursor: isExecuting ? 'not-allowed' : 'pointer',
                boxShadow: isExecuting ? 'none' : 'var(--glow-danger)',
                animation: !isExecuting ? 'pulse 2s infinite' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s var(--ease-smooth)',
              }}
            >
              {isExecuting ? (
                <>
                  <div style={{
                    fontSize: 'var(--text-2xl)',
                    fontWeight: 800,
                    color: 'var(--strava-orange)',
                  }}>
                    {Math.round(progress)}%
                  </div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                    Revoking...
                  </div>
                </>
              ) : (
                <>
                  <span style={{ fontSize: '3rem' }}>🔴</span>
                  <span style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: 700,
                    color: 'white',
                    marginTop: 'var(--space-2)',
                  }}>
                    KILL SWITCH
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Warning Card */}
          <div
            className="card"
            style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              textAlign: 'left',
              marginBottom: 'var(--space-6)',
              opacity: isLoaded ? 1 : 0,
              transition: 'all 0.5s var(--ease-spring) 0.2s',
            }}
          >
            <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-3)' }}>
              <span style={{ fontSize: '1.5rem' }}>⚠️</span>
              <span style={{ fontWeight: 700, color: 'var(--danger-primary)' }}>Warning</span>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', margin: 0 }}>
              This will revoke consent from <strong>all {activeConsents.length} active apps</strong> instantly.
              This action cannot be undone.
            </p>
          </div>

          {/* Affected Apps */}
          <div style={{
            opacity: isLoaded ? 1 : 0,
            transition: 'all 0.5s var(--ease-spring) 0.3s',
          }}>
            <h4 style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--text-tertiary)',
              marginBottom: 'var(--space-3)',
            }}>
              Apps that will be affected
            </h4>
            <div className="flex gap-2" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
              {activeConsents.slice(0, 8).map((consent) => (
                <div
                  key={consent.id}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--bg-elevated)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.3rem',
                  }}
                  title={consent.fiduciaryName}
                >
                  {consent.fiduciaryLogo}
                </div>
              ))}
              {activeConsents.length > 8 && (
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-elevated)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: 'var(--text-tertiary)',
                }}>
                  +{activeConsents.length - 8}
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        /* Success State */
        <div style={{
          padding: 'var(--space-8) 0',
          animation: 'springIn 0.6s var(--ease-spring)',
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'var(--gradient-success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            margin: '0 auto var(--space-6)',
            boxShadow: 'var(--glow-success)',
          }}>
            ✅
          </div>
          <h2 style={{ color: 'var(--success-primary)', marginBottom: 'var(--space-2)' }}>
            You're Protected!
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-6)' }}>
            All {activeConsents.length} consents have been revoked
          </p>
          <button
            className="btn btn-primary"
            onClick={() => {
              setExecutionComplete(false);
              setProgress(0);
            }}
          >
            Done
          </button>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="modal-overlay" onClick={() => setShowConfirmation(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />

            <div style={{ padding: '0 var(--space-4) var(--space-6)', textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: 'var(--space-4)' }}>🚨</div>
              <h2 style={{ marginBottom: 'var(--space-2)' }}>Final Confirmation</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-6)' }}>
                You are about to revoke consent from <strong>{activeConsents.length} apps</strong>.<br />
                This cannot be undone.
              </p>

              <div className="flex gap-3">
                <button
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                  onClick={() => setShowConfirmation(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-danger"
                  style={{ flex: 1 }}
                  onClick={executeKillSwitch}
                >
                  🔴 Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}