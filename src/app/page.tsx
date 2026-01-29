'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function LandingPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const features = [
    { icon: '🔴', title: 'Kill Switch', desc: 'One-tap revoke all consents', color: 'var(--danger-primary)' },
    { icon: '✅', title: 'Consents', desc: 'Manage your data permissions', color: 'var(--success-primary)' },
    { icon: '👤', title: 'Digital Legacy', desc: 'Nominate your guardian', color: 'var(--premium-primary)' },
    { icon: '📥', title: 'Data Access', desc: 'Download your data', color: 'var(--strava-orange)' },
    { icon: '⚖️', title: 'Grievances', desc: '90-day resolution', color: 'var(--warning-primary)' },
    { icon: '🌐', title: '22 Languages', desc: 'DPDP Rule 3(2)', color: 'var(--success-light)' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-primary)',
      padding: 'var(--space-6) var(--space-4)',
      paddingTop: '60px',
    }}>
      {/* Hero */}
      <div style={{
        textAlign: 'center',
        marginBottom: 'var(--space-10)',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.8s var(--ease-spring)',
      }}>
        {/* Animated Logo */}
        <div style={{
          width: '100px',
          height: '100px',
          borderRadius: 'var(--radius-2xl)',
          background: 'var(--gradient-strava)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3.5rem',
          margin: '0 auto var(--space-6)',
          boxShadow: 'var(--glow-strava)',
          animation: isLoaded ? 'springIn 0.8s var(--ease-spring)' : 'none',
        }}>
          🥒
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          padding: 'var(--space-1) var(--space-3)',
          background: 'rgba(0, 210, 106, 0.1)',
          border: '1px solid rgba(0, 210, 106, 0.3)',
          borderRadius: 'var(--radius-full)',
          marginBottom: 'var(--space-4)',
          fontSize: 'var(--text-xs)',
          color: 'var(--success-primary)',
        }}>
          <span className="status-dot active" />
          DPDP Act 2023 Compliant
        </div>

        <h1 style={{
          fontSize: 'var(--text-4xl)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: 'var(--space-4)',
        }}>
          Your <span className="text-gradient">Privacy</span>,<br />
          Your <span className="text-gradient">Control</span>
        </h1>

        <p style={{
          fontSize: 'var(--text-base)',
          color: 'var(--text-secondary)',
          maxWidth: '300px',
          margin: '0 auto var(--space-6)',
          lineHeight: 1.6,
        }}>
          India's first comprehensive Consent Manager. Take control of your digital identity.
        </p>

        <Link
          href="/dashboard"
          className="btn btn-primary btn-lg animate-glow"
          style={{ width: '100%', maxWidth: '280px' }}
        >
          Get Started
          <span>→</span>
        </Link>
      </div>

      {/* Stats */}
      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          marginBottom: 'var(--space-8)',
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s var(--ease-spring) 0.2s',
        }}
      >
        {[
          { value: '100+', label: 'Apps' },
          { value: '22', label: 'Languages' },
          { value: '1M+', label: 'Users' },
        ].map((stat, i) => (
          <div key={i} className="card" style={{
            textAlign: 'center',
            padding: 'var(--space-4)',
          }}>
            <div style={{
              fontSize: 'var(--text-xl)',
              fontWeight: 800,
              color: 'var(--strava-orange)',
            }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Features Grid */}
      <div style={{
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.8s var(--ease-spring) 0.3s',
      }}>
        <h2 style={{
          fontSize: 'var(--text-xl)',
          fontWeight: 700,
          marginBottom: 'var(--space-4)',
          textAlign: 'center',
        }}>
          Powerful <span className="text-gradient">Features</span>
        </h2>

        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {features.map((feature, i) => (
            <div
              key={i}
              className="card"
              style={{
                padding: 'var(--space-4)',
                textAlign: 'center',
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.6s var(--ease-spring) ${0.4 + i * 0.05}s`,
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-lg)',
                background: `${feature.color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.4rem',
                margin: '0 auto var(--space-2)',
              }}>
                {feature.icon}
              </div>
              <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: '2px' }}>
                {feature.title}
              </div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                {feature.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        marginTop: 'var(--space-10)',
        textAlign: 'center',
        opacity: isLoaded ? 1 : 0,
        transition: 'all 0.8s var(--ease-spring) 0.6s',
      }}>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
          MeitY-registered Consent Manager under DPDP Act 2023
        </p>
      </div>
    </div>
  );
}