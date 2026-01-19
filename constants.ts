
import { Topic, VerificationStatus, Claim } from './types';

export const INITIAL_CLAIMS: Claim[] = [
  {
    id: '1',
    title: 'New Vitamin prevents all respiratory viruses',
    description: 'A viral video claiming a specific mix of vitamins can cure any virus.',
    topic: Topic.HEALTH,
    region: 'North America',
    lat: 37.0902,
    lng: -95.7129,
    status: VerificationStatus.DEBUNKED,
    score: 95,
    timestamp: new Date().toISOString(),
    verificationReport: 'Extensive clinical trials and WHO reports confirm no such multi-virus prevention vitamin exists.',
    sources: [{ title: 'WHO Health Fact Check', uri: 'https://who.int' }]
  },
  {
    id: '2',
    title: 'Secret election data leaked via encrypted app',
    description: 'Rumors of a massive leak affecting the upcoming regional elections.',
    topic: Topic.POLITICS,
    region: 'Europe',
    lat: 48.8566,
    lng: 2.3522,
    status: VerificationStatus.PENDING,
    score: 45,
    timestamp: new Date().toISOString(),
    sources: []
  },
  {
    id: '3',
    title: 'Ocean levels dropped by 10 feet in 24 hours',
    description: 'A claim circulating on social media with edited photos of beaches.',
    topic: Topic.ENVIRONMENT,
    region: 'Oceania',
    lat: -25.2744,
    lng: 133.7751,
    status: VerificationStatus.DEBUNKED,
    score: 100,
    timestamp: new Date().toISOString(),
    verificationReport: 'Satellite data and coastal monitoring stations show no anomalous drop in sea levels.',
    sources: [{ title: 'NASA Earth Observatory', uri: 'https://nasa.gov' }]
  }
];

export const TOPIC_COLORS: Record<Topic, string> = {
  [Topic.HEALTH]: 'bg-[#B36A5E]', // Brick
  [Topic.POLITICS]: 'bg-[#3A352F]', // Charcoal
  [Topic.ENVIRONMENT]: 'bg-[#8FAF9A]', // Sage
  [Topic.TECHNOLOGY]: 'bg-[#C97C5D]', // Terracotta
  [Topic.ECONOMY]: 'bg-[#D8B26E]', // Mustard
  [Topic.GENERAL]: 'bg-[#5A554F]' // Grayish brown
};
