'use client';

interface FeedItemProps {
    icon: string;
    title: string;
    subtitle: string;
    timestamp: string;
    badge?: {
        text: string;
        variant: 'strava' | 'success' | 'warning' | 'danger' | 'neutral';
    };
    onClick?: () => void;
}

export default function FeedItem({
    icon,
    title,
    subtitle,
    timestamp,
    badge,
    onClick,
}: FeedItemProps) {
    return (
        <div
            className="feed-card"
            onClick={onClick}
            style={{ cursor: onClick ? 'pointer' : 'default' }}
        >
            <div className="flex items-center gap-4">
                <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--bg-elevated)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.4rem',
                    flexShrink: 0,
                }}>
                    {icon}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="flex items-center gap-2" style={{ marginBottom: '2px' }}>
                        <span style={{
                            fontWeight: 600,
                            fontSize: 'var(--text-base)',
                            color: 'var(--text-primary)',
                        }} className="truncate">
                            {title}
                        </span>
                        {badge && (
                            <span className={`badge badge-${badge.variant}`}>
                                {badge.text}
                            </span>
                        )}
                    </div>
                    <div style={{
                        fontSize: 'var(--text-sm)',
                        color: 'var(--text-secondary)',
                    }} className="truncate">
                        {subtitle}
                    </div>
                </div>

                <div style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                }}>
                    {timestamp}
                </div>
            </div>
        </div>
    );
}
