'use client';

import { useEffect, useState, useRef } from 'react';

interface StatCardProps {
    value: number;
    label: string;
    icon?: string;
    suffix?: string;
    color?: 'strava' | 'success' | 'warning' | 'danger' | 'premium';
    animate?: boolean;
}

export default function StatCard({
    value,
    label,
    icon,
    suffix = '',
    color = 'strava',
    animate = true,
}: StatCardProps) {
    const [displayValue, setDisplayValue] = useState(animate ? 0 : value);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!animate || !isVisible) return;

        const duration = 1000;
        const steps = 30;
        const stepValue = value / steps;
        const stepDuration = duration / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += stepValue;
            if (current >= value) {
                setDisplayValue(value);
                clearInterval(timer);
            } else {
                setDisplayValue(Math.floor(current));
            }
        }, stepDuration);

        return () => clearInterval(timer);
    }, [value, animate, isVisible]);

    const colorMap = {
        strava: 'var(--strava-orange)',
        success: 'var(--success-primary)',
        warning: 'var(--warning-primary)',
        danger: 'var(--danger-primary)',
        premium: 'var(--premium-primary)',
    };

    return (
        <div
            ref={ref}
            className="stat-card"
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s var(--ease-spring)',
            }}
        >
            {icon && (
                <div style={{
                    fontSize: '1.5rem',
                    marginBottom: 'var(--space-2)',
                    opacity: 0.9,
                }}>
                    {icon}
                </div>
            )}
            <div
                className="stat-card-value"
                style={{ color: colorMap[color] }}
            >
                {displayValue}{suffix}
            </div>
            <div className="stat-card-label">{label}</div>
        </div>
    );
}
