'use client';

import { useEffect, useState } from 'react';

interface ConfettiPiece {
    id: number;
    x: number;
    color: string;
    delay: number;
    size: number;
    rotation: number;
}

interface ConfettiProps {
    show: boolean;
    onComplete?: () => void;
    duration?: number;
    pieceCount?: number;
}

const colors = [
    '#FC4C02', // Strava orange
    '#FF6B35', // Coral
    '#00D26A', // Success green
    '#6366F1', // Premium purple
    '#FBBF24', // Warning yellow
    '#FF8C5A', // Light orange
    '#2EE89E', // Light green
];

export default function Confetti({
    show,
    onComplete,
    duration = 3000,
    pieceCount = 50,
}: ConfettiProps) {
    const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

    useEffect(() => {
        if (!show) {
            setPieces([]);
            return;
        }

        const newPieces: ConfettiPiece[] = Array.from({ length: pieceCount }, (_, i) => ({
            id: i,
            x: Math.random() * 100, // percentage
            color: colors[Math.floor(Math.random() * colors.length)],
            delay: Math.random() * 500,
            size: 8 + Math.random() * 8,
            rotation: Math.random() * 360,
        }));

        setPieces(newPieces);

        const timer = setTimeout(() => {
            setPieces([]);
            onComplete?.();
        }, duration);

        return () => clearTimeout(timer);
    }, [show, pieceCount, duration, onComplete]);

    if (!show || pieces.length === 0) return null;

    return (
        <div className="confetti-container">
            {pieces.map((piece) => (
                <div
                    key={piece.id}
                    className="confetti-piece"
                    style={{
                        left: `${piece.x}%`,
                        width: `${piece.size}px`,
                        height: `${piece.size}px`,
                        backgroundColor: piece.color,
                        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                        animationDelay: `${piece.delay}ms`,
                        transform: `rotate(${piece.rotation}deg)`,
                    }}
                />
            ))}
        </div>
    );
}
