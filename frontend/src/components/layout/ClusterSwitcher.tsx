'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Server, Plus, Check } from 'lucide-react';
import { useClusterStore } from '@/stores';
import styles from './ClusterSwitcher.module.css';

const envColors: Record<string, string> = {
    production: 'var(--env-prod)',
    staging: 'var(--env-staging)',
    development: 'var(--env-dev)',
};

export function ClusterSwitcher() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const { clusters, activeClusterId, setActiveCluster } = useClusterStore();

    const activeCluster = clusters.find((c) => c.id === activeClusterId);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (clusterId: string) => {
        setActiveCluster(clusterId);
        setIsOpen(false);
    };

    return (
        <div className={styles.wrapper} ref={dropdownRef}>
            <button
                className={styles.trigger}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                <div className={styles.clusterInfo}>
                    {activeCluster ? (
                        <>
                            <span
                                className={styles.envDot}
                                style={{ backgroundColor: envColors[activeCluster.environment] }}
                            />
                            <span className={styles.clusterName}>{activeCluster.name}</span>
                        </>
                    ) : (
                        <>
                            <Server size={16} />
                            <span className={styles.clusterName}>Select Cluster</span>
                        </>
                    )}
                </div>
                <ChevronDown
                    size={16}
                    className={`${styles.chevron} ${isOpen ? styles.open : ''}`}
                />
            </button>

            {isOpen && (
                <div className={styles.dropdown}>
                    <div className={styles.dropdownHeader}>Clusters</div>

                    {clusters.length === 0 ? (
                        <div className={styles.emptyState}>
                            No clusters configured
                        </div>
                    ) : (
                        <div className={styles.clusterList}>
                            {clusters.map((cluster) => (
                                <button
                                    key={cluster.id}
                                    className={`${styles.clusterItem} ${cluster.id === activeClusterId ? styles.active : ''}`}
                                    onClick={() => handleSelect(cluster.id)}
                                >
                                    <span
                                        className={styles.envDot}
                                        style={{ backgroundColor: envColors[cluster.environment] }}
                                    />
                                    <div className={styles.clusterDetails}>
                                        <span className={styles.itemName}>{cluster.name}</span>
                                        <span className={styles.itemMeta}>
                                            {cluster.brokerCount} brokers · {cluster.topicCount} topics
                                        </span>
                                    </div>
                                    {cluster.id === activeClusterId && (
                                        <Check size={16} className={styles.checkIcon} />
                                    )}
                                </button>
                            ))}
                        </div>
                    )}

                    <div className={styles.dropdownFooter}>
                        <button className={styles.addClusterButton}>
                            <Plus size={16} />
                            Add Cluster
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
