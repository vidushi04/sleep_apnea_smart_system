export interface VitalPoint {
  time: string;
  heartRate: number;
  o2Level: number;
  pressure: number;
}

export interface ApneaEvent {
  id: string;
  time: string;
  type: 'Obstructive' | 'Central' | 'Hypopnea';
  duration: number; // seconds
  severity: 'Mild' | 'Moderate' | 'Severe';
}

export interface NightlyData {
  date: string;
  score: number;
  totalSleepTime: string;
  oia: {
    observation: string;
    insight: string;
    action: string;
  };
  vitals: VitalPoint[];
  events: ApneaEvent[];
}

export interface ForecastData {
  summary: string;
  readinessScore?: number;
  agentInsight?: string;
  actionsTaken?: string[];
  suggestedMode: string;
  copingAdvice: string[];
}

export interface HardwareStatus {
  moistureLevel: number; // 0-100
  maskDegradation: number; // 0-100
  filterStatus: string;
  waterTank?: string;
}
