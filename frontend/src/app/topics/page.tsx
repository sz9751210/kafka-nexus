'use client';

import { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Box, ExternalLink } from 'lucide-react';
import { useClusterStore } from '@/stores';
import { Drawer } from '@/components/ui';
import styles from './page.module.css';

// Mock data for demo
const mockTopics = [
    { name: 'orders-v2', partitions: 12, replicationFactor: 3, messagesPerSec: 1523, sizeBytes: 10737418240, isInternal: false },
    { name: 'payments', partitions: 6, replicationFactor: 3, messagesPerSec: 892, sizeBytes: 5368709120, isInternal: false },
    { name: 'user-events', partitions: 24, replicationFactor: 3, messagesPerSec: 3421, sizeBytes: 21474836480, isInternal: false },
    { name: 'notifications', partitions: 3, replicationFactor: 3, messagesPerSec: 156, sizeBytes: 1073741824, isInternal: false },
    { name: '__consumer_offsets', partitions: 50, replicationFactor: 3, messagesPerSec: 0, sizeBytes: 536870912, isInternal: true },
];

function formatBytes(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

export default function TopicsPage() {
    const [search, setSearch] = useState('');
    const [showInternal, setShowInternal] = useState(false);
    const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
    const { activeClusterId } = useClusterStore();

    const filteredTopics = mockTopics.filter((topic) => {
        if (!showInternal && topic.isInternal) return false;
        if (search && !topic.name.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
    });

    const selectedTopicData = mockTopics.find((t) => t.name === selectedTopic);

    return (
        <>
            <header className="page-header">
                <h1 className="page-title">Topics</h1>
                <div className="page-actions">
                    <button className="btn btn-primary">
                        <Plus size={16} />
                        Create Topic
                    </button>
                </div>
            </header>

            <div className="page-body">
                {/* Toolbar */}
                <div className={styles.toolbar}>
                    <div className={styles.searchWrapper}>
                        <Search size={16} className={styles.searchIcon} />
                        <input
                            type="text"
                            className={`input ${styles.searchInput}`}
                            placeholder="Search topics..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className={styles.filters}>
                        <label className={styles.checkbox}>
                            <input
                                type="checkbox"
                                checked={showInternal}
                                onChange={(e) => setShowInternal(e.target.checked)}
                            />
                            <span>Show internal</span>
                        </label>
                    </div>
                </div>

                {/* Topics Table */}
                <div className="card">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Partitions</th>
                                <th>Replication</th>
                                <th>Throughput</th>
                                <th>Size</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTopics.map((topic) => (
                                <tr
                                    key={topic.name}
                                    onClick={() => setSelectedTopic(topic.name)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <td>
                                        <div className={styles.topicName}>
                                            <Box size={16} className={styles.topicIcon} />
                                            <span>{topic.name}</span>
                                            {topic.isInternal && (
                                                <span className="badge badge-info">internal</span>
                                            )}
                                        </div>
                                    </td>
                                    <td>{topic.partitions}</td>
                                    <td>{topic.replicationFactor}</td>
                                    <td>
                                        <span className="text-mono">{topic.messagesPerSec.toLocaleString()}</span>
                                        <span className="text-secondary text-xs"> msg/s</span>
                                    </td>
                                    <td>{formatBytes(topic.sizeBytes)}</td>
                                    <td>
                                        <button
                                            className="btn btn-ghost btn-sm"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                // TODO: Show context menu
                                            }}
                                        >
                                            <MoreVertical size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Topic Detail Drawer */}
            <Drawer
                open={!!selectedTopic}
                onClose={() => setSelectedTopic(null)}
                title={selectedTopic || 'Topic Details'}
                footer={
                    <>
                        <button className="btn btn-secondary" onClick={() => setSelectedTopic(null)}>
                            Close
                        </button>
                        <button className="btn btn-primary">
                            <ExternalLink size={16} />
                            Browse Messages
                        </button>
                    </>
                }
            >
                {selectedTopicData && (
                    <div className={styles.drawerContent}>
                        {/* Overview Section */}
                        <section className={styles.drawerSection}>
                            <h3 className={styles.drawerSectionTitle}>Overview</h3>
                            <dl className={styles.detailsList}>
                                <div className={styles.detailItem}>
                                    <dt>Partitions</dt>
                                    <dd>{selectedTopicData.partitions}</dd>
                                </div>
                                <div className={styles.detailItem}>
                                    <dt>Replication Factor</dt>
                                    <dd>{selectedTopicData.replicationFactor}</dd>
                                </div>
                                <div className={styles.detailItem}>
                                    <dt>Size</dt>
                                    <dd>{formatBytes(selectedTopicData.sizeBytes)}</dd>
                                </div>
                                <div className={styles.detailItem}>
                                    <dt>Throughput</dt>
                                    <dd>{selectedTopicData.messagesPerSec.toLocaleString()} msg/s</dd>
                                </div>
                            </dl>
                        </section>

                        {/* Configuration Section */}
                        <section className={styles.drawerSection}>
                            <h3 className={styles.drawerSectionTitle}>Configuration</h3>
                            <dl className={styles.detailsList}>
                                <div className={styles.detailItem}>
                                    <dt>retention.ms</dt>
                                    <dd className="text-mono">604800000</dd>
                                </div>
                                <div className={styles.detailItem}>
                                    <dt>cleanup.policy</dt>
                                    <dd className="text-mono">delete</dd>
                                </div>
                                <div className={styles.detailItem}>
                                    <dt>min.insync.replicas</dt>
                                    <dd className="text-mono">2</dd>
                                </div>
                            </dl>
                        </section>

                        {/* Actions */}
                        <section className={styles.drawerSection}>
                            <h3 className={styles.drawerSectionTitle}>Actions</h3>
                            <div className={styles.actionButtons}>
                                <button className="btn btn-secondary">Edit Config</button>
                                <button className="btn btn-secondary">View Schema</button>
                                <button className="btn btn-danger">Delete Topic</button>
                            </div>
                        </section>
                    </div>
                )}
            </Drawer>
        </>
    );
}
