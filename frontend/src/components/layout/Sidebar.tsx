'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Box,
    Users,
    Plug,
    Zap,
    Shield,
    Settings,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { useAppStore, useClusterStore } from '@/stores';
import { ClusterSwitcher } from './ClusterSwitcher';
import styles from './Sidebar.module.css';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/topics', label: 'Topics', icon: Box },
    { href: '/consumers', label: 'Consumer Groups', icon: Users },
    { href: '/connect', label: 'Kafka Connect', icon: Plug },
    { href: '/ksql', label: 'ksqlDB', icon: Zap },
    { href: '/security', label: 'Security', icon: Shield },
];

const bottomItems = [
    { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const { sidebarCollapsed, toggleSidebar } = useAppStore();
    const { clusters, activeClusterId } = useClusterStore();

    const activeCluster = clusters.find((c) => c.id === activeClusterId);

    return (
        <aside className={`sidebar ${sidebarCollapsed ? styles.collapsed : ''}`}>
            <div className="sidebar-header">
                <span className="sidebar-logo">
                    {sidebarCollapsed ? 'KN' : 'Kafka Nexus'}
                </span>
            </div>

            {!sidebarCollapsed && <ClusterSwitcher />}

            <nav className="sidebar-nav">
                <div className="nav-group">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`nav-item ${isActive ? 'active' : ''}`}
                                title={sidebarCollapsed ? item.label : undefined}
                            >
                                <Icon className="nav-item-icon" size={20} />
                                {!sidebarCollapsed && <span>{item.label}</span>}
                            </Link>
                        );
                    })}
                </div>
            </nav>

            <div className={styles.sidebarFooter}>
                {bottomItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                            title={sidebarCollapsed ? item.label : undefined}
                        >
                            <Icon className="nav-item-icon" size={20} />
                            {!sidebarCollapsed && <span>{item.label}</span>}
                        </Link>
                    );
                })}

                <button
                    className={styles.collapseButton}
                    onClick={toggleSidebar}
                    aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {sidebarCollapsed ? (
                        <ChevronRight size={16} />
                    ) : (
                        <ChevronLeft size={16} />
                    )}
                </button>
            </div>
        </aside>
    );
}
