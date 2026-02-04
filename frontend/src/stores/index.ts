import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Cluster, User } from '@/types/api';

// === App Store ===
interface AppState {
    theme: 'dark' | 'light' | 'system';
    density: 'comfortable' | 'compact';
    sidebarCollapsed: boolean;
    commandPaletteOpen: boolean;

    setTheme: (theme: AppState['theme']) => void;
    setDensity: (density: AppState['density']) => void;
    toggleSidebar: () => void;
    toggleCommandPalette: () => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            theme: 'dark',
            density: 'comfortable',
            sidebarCollapsed: false,
            commandPaletteOpen: false,

            setTheme: (theme) => set({ theme }),
            setDensity: (density) => set({ density }),
            toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
            toggleCommandPalette: () => set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
        }),
        {
            name: 'kafka-nexus-app',
            partialize: (state) => ({
                theme: state.theme,
                density: state.density,
                sidebarCollapsed: state.sidebarCollapsed,
            }),
        }
    )
);

// === Cluster Store ===
interface ClusterState {
    clusters: Cluster[];
    activeClusterId: string | null;

    setClusters: (clusters: Cluster[]) => void;
    setActiveCluster: (clusterId: string) => void;
    addCluster: (cluster: Cluster) => void;
    removeCluster: (clusterId: string) => void;
}

export const useClusterStore = create<ClusterState>()(
    persist(
        (set) => ({
            clusters: [],
            activeClusterId: null,

            setClusters: (clusters) => set({ clusters }),
            setActiveCluster: (clusterId) => set({ activeClusterId: clusterId }),
            addCluster: (cluster) => set((state) => ({
                clusters: [...state.clusters, cluster]
            })),
            removeCluster: (clusterId) => set((state) => ({
                clusters: state.clusters.filter((c) => c.id !== clusterId),
                activeClusterId: state.activeClusterId === clusterId ? null : state.activeClusterId,
            })),
        }),
        {
            name: 'kafka-nexus-clusters',
            partialize: (state) => ({ activeClusterId: state.activeClusterId }),
        }
    )
);

// === Auth Store ===
interface AuthState {
    user: User | null;
    accessToken: string | null;
    isAuthenticated: boolean;

    login: (user: User, token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            accessToken: null,
            isAuthenticated: false,

            login: (user, token) => set({
                user,
                accessToken: token,
                isAuthenticated: true
            }),
            logout: () => set({
                user: null,
                accessToken: null,
                isAuthenticated: false
            }),
        }),
        {
            name: 'kafka-nexus-auth',
        }
    )
);
