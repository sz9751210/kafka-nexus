'use client';

import { useEffect, useCallback } from 'react';
import { Search, ArrowRight, Box, Users, Plug, Settings, LucideIcon } from 'lucide-react';
import { useAppStore } from '@/stores';
import { useRouter } from 'next/navigation';
import styles from './CommandPalette.module.css';

interface CommandItem {
    id: string;
    label: string;
    icon: LucideIcon;
    action: () => void;
    shortcut?: string[];
    category: string;
}

export function CommandPalette() {
    const router = useRouter();
    const { commandPaletteOpen, toggleCommandPalette } = useAppStore();

    const commands: CommandItem[] = [
        {
            id: 'goto-topics',
            label: 'Go to Topics',
            icon: Box,
            action: () => router.push('/topics'),
            shortcut: ['G', 'T'],
            category: 'Navigation',
        },
        {
            id: 'goto-consumers',
            label: 'Go to Consumer Groups',
            icon: Users,
            action: () => router.push('/consumers'),
            shortcut: ['G', 'C'],
            category: 'Navigation',
        },
        {
            id: 'goto-connect',
            label: 'Go to Kafka Connect',
            icon: Plug,
            action: () => router.push('/connect'),
            shortcut: ['G', 'K'],
            category: 'Navigation',
        },
        {
            id: 'goto-settings',
            label: 'Go to Settings',
            icon: Settings,
            action: () => router.push('/settings'),
            category: 'Navigation',
        },
    ];

    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            // Cmd/Ctrl + K to toggle
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                toggleCommandPalette();
            }

            // Escape to close
            if (e.key === 'Escape' && commandPaletteOpen) {
                toggleCommandPalette();
            }
        },
        [commandPaletteOpen, toggleCommandPalette]
    );

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    const executeCommand = (command: CommandItem) => {
        command.action();
        toggleCommandPalette();
    };

    if (!commandPaletteOpen) return null;

    // Group commands by category
    const groupedCommands = commands.reduce((acc, cmd) => {
        if (!acc[cmd.category]) acc[cmd.category] = [];
        acc[cmd.category].push(cmd);
        return acc;
    }, {} as Record<string, CommandItem[]>);

    return (
        <div className="command-palette-backdrop" onClick={toggleCommandPalette}>
            <div className="command-palette" onClick={(e) => e.stopPropagation()}>
                <div className={styles.inputWrapper}>
                    <Search size={20} className={styles.searchIcon} />
                    <input
                        type="text"
                        className="command-input"
                        placeholder="Type a command or search..."
                        autoFocus
                    />
                </div>

                <div className="command-results">
                    {Object.entries(groupedCommands).map(([category, items]) => (
                        <div key={category} className="command-group">
                            <div className="command-group-title">{category}</div>
                            {items.map((cmd) => {
                                const Icon = cmd.icon;
                                return (
                                    <div
                                        key={cmd.id}
                                        className="command-item"
                                        onClick={() => executeCommand(cmd)}
                                    >
                                        <Icon size={18} className="command-item-icon" />
                                        <span className="command-item-title">{cmd.label}</span>
                                        {cmd.shortcut && (
                                            <div className="command-item-shortcut">
                                                {cmd.shortcut.map((key, i) => (
                                                    <kbd key={i}>{key}</kbd>
                                                ))}
                                            </div>
                                        )}
                                        <ArrowRight size={14} className={styles.arrowIcon} />
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
