import type { APIError } from '@/types/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

interface RequestOptions extends RequestInit {
    params?: Record<string, string | number | boolean | undefined>;
}

class ApiClient {
    private baseUrl: string;
    private accessToken: string | null = null;
    private clusterId: string | null = null;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    setAccessToken(token: string | null) {
        this.accessToken = token;
    }

    setClusterId(clusterId: string | null) {
        this.clusterId = clusterId;
    }

    private buildUrl(path: string, params?: Record<string, string | number | boolean | undefined>): string {
        const url = new URL(`${this.baseUrl}${path}`);

        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                if (value !== undefined) {
                    url.searchParams.append(key, String(value));
                }
            });
        }

        return url.toString();
    }

    private async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
        const { params, ...fetchOptions } = options;

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            ...(options.headers as Record<string, string>),
        };

        if (this.accessToken) {
            headers['Authorization'] = `Bearer ${this.accessToken}`;
        }

        if (this.clusterId) {
            headers['X-Cluster-Id'] = this.clusterId;
        }

        const response = await fetch(this.buildUrl(path, params), {
            ...fetchOptions,
            headers,
        });

        if (!response.ok) {
            const error: APIError = await response.json().catch(() => ({
                type: 'unknown',
                title: 'Request failed',
                status: response.status,
                detail: response.statusText,
            }));
            throw error;
        }

        // Handle no content responses
        if (response.status === 204) {
            return {} as T;
        }

        return response.json();
    }

    // === Cluster API ===
    clusters = {
        list: () => this.request<{ clusters: import('@/types/api').Cluster[] }>('/clusters'),
        get: (id: string) => this.request<import('@/types/api').Cluster>(`/clusters/${id}`),
        create: (data: import('@/types/api').ClusterConfig) =>
            this.request<import('@/types/api').Cluster>('/clusters', {
                method: 'POST',
                body: JSON.stringify(data),
            }),
        update: (id: string, data: Partial<import('@/types/api').ClusterConfig>) =>
            this.request<import('@/types/api').Cluster>(`/clusters/${id}`, {
                method: 'PUT',
                body: JSON.stringify(data),
            }),
        delete: (id: string) =>
            this.request<void>(`/clusters/${id}`, { method: 'DELETE' }),
    };

    // === Broker API ===
    brokers = {
        list: (clusterId: string) =>
            this.request<{ brokers: import('@/types/api').Broker[] }>(`/clusters/${clusterId}/brokers`),
        get: (clusterId: string, brokerId: number) =>
            this.request<import('@/types/api').Broker>(`/clusters/${clusterId}/brokers/${brokerId}`),
    };

    // === Topic API ===
    topics = {
        list: (clusterId: string, params?: { search?: string; internal?: boolean; limit?: number; cursor?: string }) =>
            this.request<{ topics: import('@/types/api').Topic[]; pagination: { hasMore: boolean; nextCursor?: string } }>(
                `/clusters/${clusterId}/topics`,
                { params: params as Record<string, string | number | boolean | undefined> }
            ),
        get: (clusterId: string, topicName: string) =>
            this.request<import('@/types/api').Topic>(`/clusters/${clusterId}/topics/${topicName}`),
        create: (clusterId: string, data: import('@/types/api').CreateTopicRequest) =>
            this.request<{ name: string }>(`/clusters/${clusterId}/topics`, {
                method: 'POST',
                body: JSON.stringify(data),
            }),
        updateConfig: (clusterId: string, topicName: string, config: Record<string, string>) =>
            this.request<void>(`/clusters/${clusterId}/topics/${topicName}/config`, {
                method: 'PATCH',
                body: JSON.stringify({ config }),
            }),
        delete: (clusterId: string, topicName: string) =>
            this.request<void>(`/clusters/${clusterId}/topics/${topicName}`, { method: 'DELETE' }),
        browseMessages: (clusterId: string, topicName: string, params: import('@/types/api').BrowseMessagesParams) =>
            this.request<import('@/types/api').BrowseMessagesResponse>(
                `/clusters/${clusterId}/topics/${topicName}/messages`,
                { params: params as Record<string, string | number | boolean | undefined> }
            ),
        seekToTimestamp: (clusterId: string, topicName: string, timestamp: string, partitions?: number[]) =>
            this.request<{ offsets: Record<number, number> }>(`/clusters/${clusterId}/topics/${topicName}/seek`, {
                method: 'POST',
                body: JSON.stringify({ timestamp, partitions }),
            }),
    };

    // === Consumer Group API ===
    consumers = {
        list: (clusterId: string, params?: { search?: string; status?: string }) =>
            this.request<{ consumerGroups: import('@/types/api').ConsumerGroup[] }>(
                `/clusters/${clusterId}/consumers`,
                { params: params as Record<string, string | number | boolean | undefined> }
            ),
        get: (clusterId: string, groupId: string) =>
            this.request<import('@/types/api').ConsumerGroup & { members: import('@/types/api').ConsumerMember[]; offsets: import('@/types/api').ConsumerOffset[] }>(
                `/clusters/${clusterId}/consumers/${groupId}`
            ),
        resetOffsets: (clusterId: string, groupId: string, data: import('@/types/api').ResetOffsetsRequest) =>
            this.request<import('@/types/api').ResetOffsetsResponse>(`/clusters/${clusterId}/consumers/${groupId}/offsets`, {
                method: 'POST',
                body: JSON.stringify(data),
            }),
        delete: (clusterId: string, groupId: string) =>
            this.request<void>(`/clusters/${clusterId}/consumers/${groupId}`, { method: 'DELETE' }),
    };

    // === Connect API ===
    connect = {
        list: (clusterId: string, params?: { status?: string }) =>
            this.request<{ connectors: import('@/types/api').Connector[] }>(
                `/clusters/${clusterId}/connect`,
                { params: params as Record<string, string | number | boolean | undefined> }
            ),
        get: (clusterId: string, connectorName: string) =>
            this.request<import('@/types/api').Connector>(`/clusters/${clusterId}/connect/${connectorName}`),
        create: (clusterId: string, data: { name: string; config: Record<string, string> }) =>
            this.request<{ name: string }>(`/clusters/${clusterId}/connect`, {
                method: 'POST',
                body: JSON.stringify(data),
            }),
        update: (clusterId: string, connectorName: string, config: Record<string, string>) =>
            this.request<void>(`/clusters/${clusterId}/connect/${connectorName}`, {
                method: 'PUT',
                body: JSON.stringify({ config }),
            }),
        delete: (clusterId: string, connectorName: string) =>
            this.request<void>(`/clusters/${clusterId}/connect/${connectorName}`, { method: 'DELETE' }),
        pause: (clusterId: string, connectorName: string) =>
            this.request<void>(`/clusters/${clusterId}/connect/${connectorName}/pause`, { method: 'PUT' }),
        resume: (clusterId: string, connectorName: string) =>
            this.request<void>(`/clusters/${clusterId}/connect/${connectorName}/resume`, { method: 'PUT' }),
        restart: (clusterId: string, connectorName: string) =>
            this.request<void>(`/clusters/${clusterId}/connect/${connectorName}/restart`, { method: 'POST' }),
    };

    // === ACL API ===
    acls = {
        list: (clusterId: string, params?: { principal?: string; resourceType?: string }) =>
            this.request<{ acls: import('@/types/api').ACL[] }>(
                `/clusters/${clusterId}/acls`,
                { params: params as Record<string, string | number | boolean | undefined> }
            ),
        create: (clusterId: string, data: import('@/types/api').ACL) =>
            this.request<void>(`/clusters/${clusterId}/acls`, {
                method: 'POST',
                body: JSON.stringify(data),
            }),
        delete: (clusterId: string, data: Partial<import('@/types/api').ACL>) =>
            this.request<void>(`/clusters/${clusterId}/acls`, {
                method: 'DELETE',
                body: JSON.stringify(data),
            }),
    };

    // === Auth API ===
    auth = {
        login: (data: import('@/types/api').LoginRequest) =>
            this.request<import('@/types/api').LoginResponse>('/auth/login', {
                method: 'POST',
                body: JSON.stringify(data),
            }),
        logout: () => this.request<void>('/auth/logout', { method: 'POST' }),
        me: () => this.request<import('@/types/api').User>('/auth/me'),
    };
}

export const api = new ApiClient(API_BASE_URL);
