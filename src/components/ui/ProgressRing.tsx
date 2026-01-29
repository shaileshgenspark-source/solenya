'use client';

import { useEffect, useState, useRef } from 'react';

interface ProgressRingProps {
    progress: number; // 0-100
    size?: number;
    strokeWidth?: number;
    color?: 'strava' | 'success' | 'warning' | 'danger' | 'premium';
    children?: React.ReactNode;
    animate?: boolean;
}

export default function ProgressRing({
    progress,
    size = 120,
    strokeWidth = 8,
    color = 'strava',
    children,
    animate = true,
}: ProgressRingProps) {
    const [displayProgress, setDisplayProgress] = useState(animate ? 0 : progress);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (displayProgress / 100) * circumference;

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

        const duration = 1500;
        const steps = 60;
        const stepValue = progress / steps;
        const stepDuration = duration / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += stepValue;
            if (current >= progress) {
                setDisplayProgress(progress);
                clearInterval(timer);
            } else {
                setDisplayProgress(current);
            }
        }, stepDuration);

        return () => clearInterval(timer);
    }, [progress, animate, isVisible]);

    const colorMap = {
        strava: '#FC4C02',
        success: '#00D26A',
        warning: '#FBBF24',
        danger: '#EF4444',
        premium: '#6366F1',
    };

    const gradientId = `progress-gradient-${color}`;

    return (
        <div ref={ref} className="progress-ring" style={{ width: size, height: size }}>
            <svg width={size} height={size}>
                <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={colorMap[color]} />
                        <stop offset="100%" stopColor={color === 'strava' ? '#FF6B35' : colorMap[color]} />
                    </linearGradient>
                </defs>

                {/* Background circle */}
                <circle
                    className="progress-ring-bg"
                    stroke="var(--bg-elevated)"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />

                {/* Progress circle */}
                <circle
                    className="progress-ring-fill"
                    stroke={`url(#${gradientId})`}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                    style={{
                        strokeDasharray: circumference,
                        strokeDashoffset,
                        transform: 'rotate(-90deg)',
                        transformOrigin: '50% 50%',
                        transition: 'stroke-dashoffset 1s var(--ease-spring)',
                    }}
                />
            </svg>

            {children && (
                <div style={{
                    position: 'absolute',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    {children}
                </div>
            )}
        </div>
    );
}
