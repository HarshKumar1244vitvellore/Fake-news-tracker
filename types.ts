
export enum Topic {
  HEALTH = 'Health',
  POLITICS = 'Politics',
  ENVIRONMENT = 'Environment',
  TECHNOLOGY = 'Technology',
  ECONOMY = 'Economy',
  GENERAL = 'General'
}

export enum VerificationStatus {
  VERIFIED = 'Verified',
  DEBUNKED = 'Debunked',
  PENDING = 'Pending',
  INCONCLUSIVE = 'Inconclusive'
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface Claim {
  id: string;
  title: string;
  description: string;
  topic: Topic;
  region: string;
  lat: number;
  lng: number;
  status: VerificationStatus;
  score: number; // 0 (Real) to 100 (Fake)
  timestamp: string;
  verificationReport?: string;
  sources: GroundingSource[];
}

export interface TrendData {
  date: string;
  count: number;
  debunked: number;
}
