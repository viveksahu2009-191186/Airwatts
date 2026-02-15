
export interface TurbineTelemetry {
  powerOutput: number; // Wind kW
  solarOutput: number; // Solar kW
  cumulativeEnergy: number; // Total kWh
  waterHarvestRate: number; // L/h
  waterTotal: number; // L
  carbonCaptureRate: number; // kg/h
  carbonTotal: number; // kg
  airProcessedDay: number; // m3
  altitude: number; // meters
  rpm: number;
  bladeEfficiency: number; // %
  vibrationLevel: number; // mm/s
  motorTemp: number; // °C
  tetherTension: number; // kN
  surveillanceActive: boolean;
  activeDrones: number;
  droneStatus: 'docked' | 'patrolling' | 'charging';
  connectedNodes: number;
  meshStability: number; // %
  heliumLevel: number; // %
  heliumPressure: number; // PSI
}

export interface WindData {
  speed: number;
  direction: number;
  gustSpeed: number;
  shearFactor: number;
  profile: Array<{ altitude: number; speed: number }>;
  humidity: number; // %
  irradiance: number; // W/m2
}

export interface AIInsight {
  recommendation: string;
  optimalAltitude: number;
  riskAssessment: 'Low' | 'Moderate' | 'High';
  estimatedOutputNext24h: number;
  waterYieldProjected: number;
  swarmOptimization: string;
  buoyancyStrategy: string;
  maintenanceSchedule: Array<{ task: string; priority: 'Low' | 'Medium' | 'High'; component: string }>;
  recentDroneChecks: Array<{ droneId: string; result: string; timestamp: string }>;
}

export type ViewType = 'overview' | 'telemetry' | 'health' | 'ai' | 'weather' | 'surveillance' | 'swarm' | 'maintenance' | 'carbon';
