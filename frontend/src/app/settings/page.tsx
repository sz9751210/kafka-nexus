'use client';

import { Sun, Moon, Monitor } from 'lucide-react';
import { useAppStore } from '@/stores';
import styles from './page.module.css';

export default function SettingsPage() {
    const { theme, setTheme, density, setDensity } = useAppStore();

    return (
        <>
            <header className="page-header">
                <h1 className="page-title">Settings</h1>
            </header>

            <div className="page-body">
                {/* Appearance */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Appearance</h2>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <h3>Theme</h3>
                            <p>Choose your preferred color scheme</p>
                        </div>
                        <div className={styles.themeOptions}>
                            <button
                                className={`${styles.themeButton} ${theme === 'light' ? styles.active : ''}`}
                                onClick={() => setTheme('light')}
                            >
                                <Sun size={18} />
                                Light
                            </button>
                            <button
                                className={`${styles.themeButton} ${theme === 'dark' ? styles.active : ''}`}
                                onClick={() => setTheme('dark')}
                            >
                                <Moon size={18} />
                                Dark
                            </button>
                            <button
                                className={`${styles.themeButton} ${theme === 'system' ? styles.active : ''}`}
                                onClick={() => setTheme('system')}
                            >
                                <Monitor size={18} />
                                System
                            </button>
                        </div>
                    </div>

                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <h3>Density</h3>
                            <p>Adjust the spacing and size of interface elements</p>
                        </div>
                        <div className={styles.densityOptions}>
                            <button
                                className={`${styles.densityButton} ${density === 'comfortable' ? styles.active : ''}`}
                                onClick={() => setDensity('comfortable')}
                            >
                                Comfortable
                            </button>
                            <button
                                className={`${styles.densityButton} ${density === 'compact' ? styles.active : ''}`}
                                onClick={() => setDensity('compact')}
                            >
                                Compact
                            </button>
                        </div>
                    </div>
                </section>

                {/* Clusters */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Clusters</h2>
                    <div className={styles.setting}>
                        <div className={styles.settingInfo}>
                            <h3>Manage Clusters</h3>
                            <p>Add, edit, or remove Kafka cluster connections</p>
                        </div>
                        <button className="btn btn-secondary">Manage Clusters</button>
                    </div>
                </section>

                {/* About */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>About</h2>
                    <div className={styles.aboutInfo}>
                        <p><strong>Kafka Nexus</strong></p>
                        <p className={styles.version}>Version 0.1.0</p>
                        <p className={styles.copyright}>© 2025 Kafka Nexus</p>
                    </div>
                </section>
            </div>
        </>
    );
}
