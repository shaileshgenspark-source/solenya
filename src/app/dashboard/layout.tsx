'use client';

import { ReactNode } from 'react';
import BottomNav from '@/components/ui/BottomNav';

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <div className="page-wrapper">
            {/* Top Header */}
            <header className="top-header">
                <div className="flex items-center gap-3">
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: 'var(--radius-lg)',
                        background: 'var(--gradient-strava)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem',
                    }}>
                        🥒
                    </div>
                    <div>
                        <div style={{
                            fontWeight: 700,
                            fontSize: 'var(--text-lg)',
                            background: 'var(--gradient-strava)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            Solenya
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button className="btn btn-icon btn-ghost" style={{ position: 'relative' }}>
                        <span style={{ fontSize: '1.2rem' }}>🔔</span>
                        <span style={{
                            position: 'absolute',
                            top: '6px',
                            right: '6px',
                            width: '10px',
                            height: '10px',
                            background: 'var(--danger-primary)',
                            borderRadius: '50%',
                            border: '2px solid var(--bg-primary)',
                        }} />
                    </button>
                    <button className="btn btn-icon btn-ghost">
                        <span style={{ fontSize: '1.2rem' }}>👤</span>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="page-content">
                {children}
            </main>

            {/* Bottom Navigation */}
            <BottomNav />
        </div>
    );
}