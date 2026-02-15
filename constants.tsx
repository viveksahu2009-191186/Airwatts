
import React from 'react';
import { 
  Activity, 
  Wind, 
  ShieldAlert, 
  BarChart3, 
  Cpu, 
  Gauge, 
  Zap,
  Camera,
  Droplets,
  Sun,
  Share2,
  Navigation,
  Cloud,
  ClipboardCheck,
  Video,
  Leaf
} from 'lucide-react';

export const COLORS = {
  primary: '#0ea5e9', // Sky 500
  secondary: '#6366f1', // Indigo 500
  success: '#22c55e', // Green 500
  warning: '#f59e0b', // Amber 500
  danger: '#ef4444', // Red 500
  background: '#f8fafc',
  card: 'rgba(255, 255, 255, 0.7)', // Glass effect
};

export const MENU_ITEMS = [
  { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'carbon', label: 'Carbon Capture', icon: <Leaf className="w-5 h-5 text-emerald-500" /> },
  { id: 'swarm', label: 'Swarm & Mesh', icon: <Navigation className="w-5 h-5" /> },
  { id: 'maintenance', label: 'Maintenance', icon: <ClipboardCheck className="w-5 h-5" /> },
  { id: 'telemetry', label: 'Telemetry', icon: <Gauge className="w-5 h-5" /> },
  { id: 'weather', label: 'Atmosphere', icon: <Wind className="w-5 h-5" /> },
  { id: 'surveillance', label: 'Security', icon: <Camera className="w-5 h-5" /> },
  { id: 'health', label: 'Health', icon: <ShieldAlert className="w-5 h-5" /> },
  { id: 'ai', label: 'AI Predictor', icon: <Cpu className="w-5 h-5" /> },
];

export const MOCK_TELEMETRY: any = {
  powerOutput: 452.4,
  solarOutput: 84.2,
  cumulativeEnergy: 8421.2,
  waterHarvestRate: 12.5,
  waterTotal: 412.0,
  carbonCaptureRate: 3.4,
  carbonTotal: 84.5,
  airProcessedDay: 124500,
  altitude: 320,
  rpm: 1240,
  bladeEfficiency: 94.2,
  vibrationLevel: 1.2,
  motorTemp: 54,
  tetherTension: 45.8,
  surveillanceActive: true,
  activeDrones: 8,
  droneStatus: 'patrolling',
  connectedNodes: 4,
  meshStability: 99.2,
  heliumLevel: 98.4,
  heliumPressure: 14.2
};
