// API Types for Kafka Nexus

// === Cluster Types ===
export interface Cluster {
  id: string;
  name: string;
  environment: 'production' | 'staging' | 'development';
  bootstrapServers: string[];
  status: 'connected' | 'disconnected' | 'error';
  brokerCount: number;
  topicCount: number;
  createdAt: string;
}

export interface ClusterAuth {
  type: 'none' | 'sasl_plain' | 'sasl_scram' | 'sasl_ssl';
  mechanism?: string;
  username?: string;
  password?: string;
}

export interface ClusterConfig {
  name: string;
  environment: Cluster['environment'];
  bootstrapServers: string[];
  auth?: ClusterAuth;
  schemaRegistry?: {
    url: string;
    auth?: { username: string; password: string };
  };
}

// === Broker Types ===
export interface Broker {
  id: number;
  host: string;
  port: number;
  isController: boolean;
  rack?: string;
  metrics: BrokerMetrics;
  partitions: {
    leader: number;
    replica: number;
    underReplicated: number;
  };
}

export interface BrokerMetrics {
  diskUsageBytes: number;
  diskTotalBytes: number;
  cpuPercent: number;
  networkInBytesPerSec: number;
  networkOutBytesPerSec: number;
}

// === Topic Types ===
export interface Topic {
  name: string;
  partitions: number;
  replicationFactor: number;
  config: Record<string, string>;
  metrics: TopicMetrics;
  isInternal: boolean;
}

export interface TopicMetrics {
  messagesPerSec: number;
  bytesPerSec: number;
  sizeBytes: number;
}

export interface CreateTopicRequest {
  name: string;
  partitions: number;
  replicationFactor: number;
  config?: Record<string, string>;
}

// === Message Types ===
export interface KafkaMessage {
  partition: number;
  offset: number;
  timestamp: string;
  timestampType: 'CreateTime' | 'LogAppendTime';
  key: MessageValue;
  value: MessageValue;
  headers: MessageHeader[];
}

export interface MessageValue {
  format: 'json' | 'avro' | 'protobuf' | 'string' | 'hex' | 'unknown';
  decoded: boolean;
  schemaId?: number;
  schemaVersion?: number;
  raw: string; // Base64 encoded
  value: unknown;
}

export interface MessageHeader {
  key: string;
  value: string;
}

export interface BrowseMessagesParams {
  partition?: number;
  offset?: number;
  limit?: number;
  direction?: 'forward' | 'backward';
  timestamp?: string;
  filter?: string;
  format?: 'auto' | 'json' | 'avro' | 'protobuf' | 'string' | 'hex';
  decode?: boolean;
  maskPII?: boolean;
}

export interface BrowseMessagesResponse {
  messages: KafkaMessage[];
  pagination: {
    hasMore: boolean;
    nextOffset?: Record<number, number>;
    prevOffset?: Record<number, number>;
  };
  stats: {
    scanned: number;
    matched: number;
    duration_ms: number;
  };
}

// === Consumer Group Types ===
export interface ConsumerGroup {
  groupId: string;
  state: 'Stable' | 'PreparingRebalance' | 'CompletingRebalance' | 'Empty' | 'Dead';
  protocol: string;
  coordinator: { id: number; host: string };
  members: number;
  topics: string[];
  lag: ConsumerLag;
}

export interface ConsumerLag {
  total: number;
  byPartition: Record<string, Record<number, number>>;
}

export interface ConsumerMember {
  memberId: string;
  clientId: string;
  host: string;
  assignments: { topic: string; partitions: number[] }[];
}

export interface ConsumerOffset {
  topic: string;
  partition: number;
  currentOffset: number;
  endOffset: number;
  lag: number;
}

export interface ResetOffsetsRequest {
  strategy: 'to_earliest' | 'to_latest' | 'to_datetime' | 'shift_by';
  value?: string | number;
  topics?: string[];
  partitions?: number[];
  dryRun?: boolean;
}

export interface ResetOffsetsResponse {
  dryRun: boolean;
  changes: {
    topic: string;
    partition: number;
    currentOffset: number;
    newOffset: number;
    messagesSkipped: number;
  }[];
}

// === Connector Types ===
export interface Connector {
  name: string;
  type: 'source' | 'sink';
  state: 'RUNNING' | 'PAUSED' | 'FAILED' | 'UNASSIGNED';
  plugin: string;
  tasks: { running: number; total: number };
  config: Record<string, string>;
}

export interface ConnectorTask {
  id: number;
  state: 'RUNNING' | 'FAILED' | 'PAUSED';
  workerId: string;
  trace?: string;
}

// === ACL Types ===
export interface ACL {
  principal: string;
  resourceType: 'Topic' | 'Group' | 'Cluster' | 'TransactionalId';
  resourceName: string;
  patternType: 'LITERAL' | 'PREFIXED';
  operation: 'READ' | 'WRITE' | 'CREATE' | 'DELETE' | 'ALTER' | 'DESCRIBE' | 'ALL';
  permission: 'ALLOW' | 'DENY';
  host: string;
}

// === Schema Types ===
export interface Schema {
  id: number;
  subject: string;
  version: number;
  schema: string;
  schemaType: 'AVRO' | 'PROTOBUF' | 'JSON';
}

// === Auth Types ===
export interface User {
  id: string;
  email: string;
  roles: string[];
}

export interface LoginRequest {
  provider: 'local' | 'oidc';
  credentials: {
    username?: string;
    password?: string;
  };
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: User;
}

// === Pagination ===
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    hasMore: boolean;
    nextCursor?: string;
  };
}

// === Error Types ===
export interface APIError {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance?: string;
}
