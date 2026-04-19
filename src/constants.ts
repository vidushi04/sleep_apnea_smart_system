import { NightlyData, ForecastData, HardwareStatus } from './types';

export const MOCK_NIGHTLY_DATA: NightlyData = {
  date: '2026-04-18',
  score: 84,
  totalSleepTime: '7h 24m',
  oia: {
    observation: 'Your mask seal weakened around 3 AM.',
    insight: 'Air pressure was leaking, potentially reducing therapy effectiveness.',
    action: 'The system gently increased the air pressure by 1.5 cmH2O to compensate, keeping your O2 levels stable at 96%.'
  },
  vitals: [
    { time: '22:00', heartRate: 72, o2Level: 98, pressure: 7.0 },
    { time: '23:00', heartRate: 68, o2Level: 97, pressure: 7.2 },
    { time: '00:00', heartRate: 65, o2Level: 97, pressure: 7.5 },
    { time: '01:00', heartRate: 64, o2Level: 96, pressure: 8.0 },
    { time: '01:30', heartRate: 75, o2Level: 91, pressure: 10.5 }, // Event spike
    { time: '02:00', heartRate: 66, o2Level: 96, pressure: 8.5 },
    { time: '03:00', heartRate: 65, o2Level: 95, pressure: 8.8 },
    { time: '03:45', heartRate: 78, o2Level: 89, pressure: 11.2 }, // Event spike
    { time: '04:00', heartRate: 67, o2Level: 96, pressure: 9.0 },
    { time: '05:00', heartRate: 63, o2Level: 97, pressure: 9.2 },
    { time: '05:30', heartRate: 72, o2Level: 92, pressure: 10.8 }, // Event spike
    { time: '06:00', heartRate: 68, o2Level: 98, pressure: 8.0 },
  ],
  events: [
    { id: '1', time: '01:30', type: 'Obstructive', duration: 12, severity: 'Mild' },
    { id: '2', time: '03:45', type: 'Hypopnea', duration: 8, severity: 'Mild' },
    { id: '3', time: '05:30', type: 'Obstructive', duration: 15, severity: 'Moderate' }
  ]
};

export const PRESSURE_NORM = 8.0;

export const MOCK_FORECAST: ForecastData = {
  summary: 'Your body is recovering from high exertion today.',
  readinessScore: 94,
  agentInsight: 'Your daytime heart rate was 15% higher than usual. This often leads to heavier deep sleep and increased airway relaxation.',
  actionsTaken: [
    'Pre-warmed humidifier to Level 4',
    'Edge ML set to high-sensitivity monitoring',
    'Anti-leak threshold adjusted for deep sleep'
  ],
  suggestedMode: 'Hyper-Responsive Mode enabled.',
  copingAdvice: [
    'Perform 5 minutes of guided breathing.',
    'Sleep on your left side to maximize airway openness.',
    'Hydrate now to prevent overnight dryness.'
  ]
};

export const MOCK_HARDWARE: HardwareStatus = {
  moistureLevel: 80,
  maskDegradation: 12, // 12 days ago
  filterStatus: 'Notice soon (28 days)',
  waterTank: 'Good (80% full)'
};
