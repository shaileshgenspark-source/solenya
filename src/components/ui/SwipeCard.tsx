'use client';

import { useState, useRef } from 'react';

interface SwipeCardProps {
    children: React.ReactNode;
    onSwipeLeft?: () => void;
    onSwipeRight?: () => void;
    leftAction?: { icon: string; label: string };
    rightAction?: { icon: string; label: string };
    threshold?: number;
}

export default function SwipeCard({
    children,
    onSwipeLeft,
    onSwipeRight,
    leftAction = { icon: '❌', label: 'Revoke' },
    rightAction = { icon: '👁️', label: 'View' },
    threshold = 80,
}: SwipeCardProps) {
    const [translateX, setTranslateX] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const startX = useRef(0);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleTouchStart = (e: React.TouchEvent) => {
        setIsDragging(true);
        startX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging) return;

        const currentX = e.touches[0].clientX;
        const diff = currentX - startX.current;

        // Limit drag distance
        const maxDrag = 120;
        const limitedDiff = Math.max(-maxDrag, Math.min(maxDrag, diff));

        setTranslateX(limitedDiff);
    };

    const handleTouchEnd = () => {
        setIsDragging(false);

        if (translateX < -threshold && onSwipeLeft) {
            onSwipeLeft();
        } else if (translateX > threshold && onSwipeRight) {
            onSwipeRight();
        }

        setTranslateX(0);
    };

    const leftOpacity = Math.min(1, Math.abs(Math.min(0, translateX)) / threshold);
    const rightOpacity = Math.min(1, Math.max(0, translateX) / threshold);

    return (
        <div className="swipe-card-container">
            {/* Left action (revealed on swipe left) */}
            <div
                className="swipe-action-left"
                style={{
                    opacity: leftOpacity,
                    transform: `scale(${0.8 + leftOpacity * 0.2})`,
                }}
            >
                <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '1.8rem' }}>{leftAction.icon}</span>
                    <div style={{ fontSize: 'var(--text-xs)', marginTop: '4px', fontWeight: 600 }}>
                        {leftAction.label}
                    </div>
                </div>
            </div>

            {/* Right action (revealed on swipe right) */}
            <div
                className="swipe-action-right"
                style={{
                    opacity: rightOpacity,
                    transform: `scale(${0.8 + rightOpacity * 0.2})`,
                }}
            >
                <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '1.8rem' }}>{rightAction.icon}</span>
                    <div style={{ fontSize: 'var(--text-xs)', marginTop: '4px', fontWeight: 600 }}>
                        {rightAction.label}
                    </div>
                </div>
            </div>

            {/* Main card */}
            <div
                ref={cardRef}
                className="swipe-card"
                style={{
                    transform: `translateX(${translateX}px)`,
                    transition: isDragging ? 'none' : 'transform 0.4s var(--ease-spring)',
                    backgroundColor: 'var(--bg-card)',
                    position: 'relative',
                    zIndex: 2,
                }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                {children}
            </div>
        </div>
    );
}
