'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
    href: string;
    label: string;
    icon: string;
    isKillSwitch?: boolean;
    badge?: number;
}

const navItems: NavItem[] = [
    { href: '/dashboard', label: 'Home', icon: '🏠' },
    { href: '/consents', label: 'Consents', icon: '📋' },
    { href: '/kill-switch', label: 'Kill', icon: '🔴', isKillSwitch: true },
    { href: '/data-requests', label: 'Data', icon: '📥' },
    { href: '/settings', label: 'Settings', icon: '⚙️' },
];

export default function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="bottom-nav">
            {navItems.map((item) => {
                const isActive = pathname === item.href ||
                    (item.href === '/dashboard' && pathname === '/');

                if (item.isKillSwitch) {
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="nav-item nav-item-kill"
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                            }}
                        >
                            <span className="nav-item-icon">{item.icon}</span>
                        </Link>
                    );
                }

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`nav-item ${isActive ? 'active' : ''}`}
                        style={{ textDecoration: 'none' }}
                    >
                        <span className="nav-item-icon">{item.icon}</span>
                        <span>{item.label}</span>
                        {item.badge && <span className="nav-badge">{item.badge}</span>}
                    </Link>
                );
            })}
        </nav>
    );
}
