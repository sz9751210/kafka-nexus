'use client';

import { useState } from 'react';
import { Search, Users, AlertCircle, ChevronRight } from 'lucide-react';
import { Drawer } from '@/components/ui';
import styles from './page.module.css';

// Mock data
const mockConsumerGroups = [
    {
        groupId: 'order-processing-service',
        state: 'Stable',
        members: 3,
        topics: ['orders-v2', 'payments'],
        totalLag: 2345,
        lagByPartition: { 'orders-v2': { 0: 100, 1: 2000, 2: 45 }, payments: { 0: 200 } },
    },
    {
        groupId: 'notification-sender',
        state: 'Stable',
        members: 2,
        topics: ['notifications'],
        totalLag: 12,
        lagByPartition: { notifications: { 0: 5, 1: 4, 2: 3 } },
    },
    {
        groupId: 'analytics-pipeline',
        state: 'Stable',
        members: 5,
        topics: ['user-events'],
        totalLag: 156789,
        lagByPartition: { 'user-events': { 0: 50000, 1: 60000, 2: 46789 } },
    },
    {
        groupId: 'dead-consumer',
        state: 'Empty',
        members: 0,
        topics: ['orders-v2'],
        totalLag: 0,
        lagByPartition: {},
    },
];

function getLagColor(lag: number): string {
    if (lag < 100) return 'success';
    if (lag < 1000) return 'warning';
    return 'danger';
}

function getStateColor(state: string): string {
    switch (state) {
        case 'Stable':
            return 'success';
        case 'PreparingRebalance':
        case 'CompletingRebalance':
            return 'warning';
        case 'Empty':
        case 'Dead':
            return 'danger';
        default:
            return 'info';
    }
}

export default function ConsumersPage() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [selectedGroup, setSelectedGroup] = useState<string | null>(null);

    const filteredGroups = mockConsumerGroups.filter((group) => {
        if (search && !group.groupId.toLowerCase().includes(search.toLowerCase())) {
            return false;
        }
        if (statusFilter !== 'all') {
            if (statusFilter === 'active' && group.state !== 'Stable') return false;
            if (statusFilter === 'empty' && group.state !== 'Empty') return false;
            if (statusFilter === 'lagging' && group.totalLag < 1000) return false;
        }
        return true;
    });

    const selectedGroupData = mockConsumerGroups.find((g) => g.groupId === selectedGroup);

    return (
        <>
            <header className="page-header">
                <h1 className="page-title">Consumer Groups</h1>
            </header>

            <div className="page-body">
                {/* Toolbar */}
                <div className={styles.toolbar}>
                    <div className={styles.searchWrapper}>
                        <Search size={16} className={styles.searchIcon} />
                        <input
                            type="text"
                            className={`input ${styles.searchInput}`}
                            placeholder="Search consumer groups..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className={styles.filters}>
                        <select
                            className="input"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="empty">Empty</option>
                            <option value="lagging">Lagging (&gt;1000)</option>
                        </select>
                    </div>
                </div>

                {/* Consumer Groups List */}
                <div className={styles.groupsList}>
                    {filteredGroups.map((group) => (
                        <div
                            key={group.groupId}
                            className={`card ${styles.groupCard}`}
                            onClick={() => setSelectedGroup(group.groupId)}
                        >
                            <div className={styles.groupHeader}>
                                <div className={styles.groupInfo}>
                                    <Users size={18} className={styles.groupIcon} />
                                    <span className={styles.groupName}>{group.groupId}</span>
                                    <span className={`badge badge-${getStateColor(group.state)}`}>
                                        {group.state}
                                    </span>
                                </div>
                                <ChevronRight size={18} className={styles.chevron} />
                            </div>

                            <div className={styles.groupStats}>
                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Members</span>
                                    <span className={styles.statValue}>{group.members}</span>
                                </div>
                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Topics</span>
                                    <span className={styles.statValue}>{group.topics.length}</span>
                                </div>
                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Total Lag</span>
                                    <span className={`${styles.statValue} ${styles[getLagColor(group.totalLag)]}`}>
                                        {group.totalLag > 0 && (
                                            <span className={`status-dot ${getLagColor(group.totalLag)}`} />
                                        )}
                                        {group.totalLag.toLocaleString()}
                                    </span>
                                </div>
                            </div>

                            {group.totalLag > 1000 && (
                                <div className={styles.lagWarning}>
                                    <AlertCircle size={14} />
                                    <span>High lag detected</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Consumer Group Detail Drawer */}
            <Drawer
                open={!!selectedGroup}
                onClose={() => setSelectedGroup(null)}
                title={selectedGroup || 'Consumer Group Details'}
                width={560}
                footer={
                    <>
                        <button className="btn btn-secondary" onClick={() => setSelectedGroup(null)}>
                            Close
                        </button>
                        <button className="btn btn-primary">Reset Offsets</button>
                    </>
                }
            >
                {selectedGroupData && (
                    <div className={styles.drawerContent}>
                        {/* Overview */}
                        <section className={styles.section}>
                            <h3 className={styles.sectionTitle}>Overview</h3>
                            <dl className={styles.detailsList}>
                                <div className={styles.detailRow}>
                                    <dt>State</dt>
                                    <dd>
                                        <span className={`badge badge-${getStateColor(selectedGroupData.state)}`}>
                                            {selectedGroupData.state}
                                        </span>
                                    </dd>
                                </div>
                                <div className={styles.detailRow}>
                                    <dt>Members</dt>
                                    <dd>{selectedGroupData.members}</dd>
                                </div>
                                <div className={styles.detailRow}>
                                    <dt>Total Lag</dt>
                                    <dd className={styles[getLagColor(selectedGroupData.totalLag)]}>
                                        {selectedGroupData.totalLag.toLocaleString()}
                                    </dd>
                                </div>
                            </dl>
                        </section>

                        {/* Partition Lag */}
                        <section className={styles.section}>
                            <h3 className={styles.sectionTitle}>Partition Lag</h3>
                            {Object.entries(selectedGroupData.lagByPartition).map(([topic, partitions]) => (
                                <div key={topic} className={styles.topicLag}>
                                    <h4 className={styles.topicName}>{topic}</h4>
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Partition</th>
                                                <th>Lag</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {Object.entries(partitions).map(([partition, lag]) => (
                                                <tr key={partition}>
                                                    <td>{partition}</td>
                                                    <td>
                                                        <span className={`status-dot ${getLagColor(lag as number)}`} />
                                                        {(lag as number).toLocaleString()}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ))}
                        </section>
                    </div>
                )}
            </Drawer>
        </>
    );
}
