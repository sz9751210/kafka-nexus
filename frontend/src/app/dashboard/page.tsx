'use client';

import { Server, Box, Users, Plug, AlertTriangle, TrendingUp, LucideIcon } from 'lucide-react';
import { useClusterStore } from '@/stores';
import styles from './page.module.css';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: { value: number; label: string };
    status?: 'success' | 'warning' | 'danger';
}

function StatCard({ title, value, icon: Icon, trend, status }: StatCardProps) {
    return (
        <div className={`card ${styles.statCard}`}>
            <div className={styles.statHeader}>
                <span className={styles.statTitle}>{title}</span>
                <Icon size={20} className={styles.statIcon} />
            </div>
            <div className={styles.statValue}>{value}</div>
            {trend && (
                <div className={styles.statTrend}>
                    <TrendingUp size={14} />
                    <span>{trend.value}% {trend.label}</span>
                </div>
            )}
            {status && (
                <div className={`status-dot ${status}`} />
            )}
        </div>
    );
}

export default function DashboardPage() {
    const { clusters, activeClusterId } = useClusterStore();
    const activeCluster = clusters.find((c) => c.id === activeClusterId);

    return (
        <>
            <header className="page-header">
                <h1 className="page-title">Dashboard</h1>
            </header>

            <div className="page-body">
                {!activeCluster ? (
                    <div className={styles.emptyState}>
                        <Server size={48} className={styles.emptyIcon} />
                        <h2>No Cluster Selected</h2>
                        <p>Select a cluster from the sidebar to view its dashboard.</p>
                        <button className="btn btn-primary">Add Cluster</button>
                    </div>
                ) : (
                    <>
                        {/* Stats Grid */}
                        <div className={styles.statsGrid}>
                            <StatCard
                                title="Brokers"
                                value={activeCluster.brokerCount}
                                icon={Server}
                                status="success"
                            />
                            <StatCard
                                title="Topics"
                                value={activeCluster.topicCount}
                                icon={Box}
                            />
                            <StatCard
                                title="Consumer Groups"
                                value="—"
                                icon={Users}
                            />
                            <StatCard
                                title="Connectors"
                                value="—"
                                icon={Plug}
                            />
                        </div>

                        {/* Alerts Section */}
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Alerts</h2>
                            <div className={`card ${styles.alertsCard}`}>
                                <div className={styles.noAlerts}>
                                    <AlertTriangle size={24} />
                                    <span>No active alerts</span>
                                </div>
                            </div>
                        </section>

                        {/* Topology Map Placeholder */}
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Live Topology</h2>
                            <div className={`card ${styles.topologyCard}`}>
                                <div className={styles.topologyPlaceholder}>
                                    <div className={styles.placeholderContent}>
                                        <Box size={48} />
                                        <h3>Topology Map</h3>
                                        <p>
                                            Interactive visualization of Brokers, Topics, Consumer Groups,
                                            and data flow coming soon.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Quick Stats Row */}
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Cluster Metrics</h2>
                            <div className={styles.metricsGrid}>
                                <div className={`card ${styles.metricCard}`}>
                                    <span className={styles.metricLabel}>Messages/sec</span>
                                    <span className={styles.metricValue}>1,523</span>
                                </div>
                                <div className={`card ${styles.metricCard}`}>
                                    <span className={styles.metricLabel}>Bytes In/sec</span>
                                    <span className={styles.metricValue}>2.1 MB</span>
                                </div>
                                <div className={`card ${styles.metricCard}`}>
                                    <span className={styles.metricLabel}>Bytes Out/sec</span>
                                    <span className={styles.metricValue}>4.2 MB</span>
                                </div>
                                <div className={`card ${styles.metricCard}`}>
                                    <span className={styles.metricLabel}>Total Lag</span>
                                    <span className={styles.metricValue}>2,345</span>
                                </div>
                            </div>
                        </section>
                    </>
                )}
            </div>
        </>
    );
}
