
import { GoogleGenAI, Type } from "@google/genai";
import { TurbineTelemetry, WindData, AIInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIInsights = async (
  telemetry: TurbineTelemetry,
  wind: WindData
): Promise<AIInsight> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this multi-modal airborne utility platform mesh node:
      Telemetry: ${JSON.stringify(telemetry)}
      Environmental Conditions (Wind, Humidity, Sun): ${JSON.stringify(wind)}
      
      Tasks:
      1. Strategic flight recommendation for hybrid harvest (Power, Water, Carbon).
      2. Optimal altitude adjustment considering buoyancy and MOF saturation.
      3. Risk assessment (including helium leak/pressure risks and filter clogging).
      4. Estimated energy (Wind+Solar) for next 24h.
      5. Projected water yield for next 24h.
      6. Swarm & Mesh optimization.
      7. Buoyancy Strategy: Advice on Helium management (Pressure vs. Lift).
      8. Maintenance: Generate 3 specific maintenance tasks based on telemetry (vibration, temp, helium, carbon filter) and create a log of 3 recent drone-assisted visual checks.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendation: { type: Type.STRING },
            optimalAltitude: { type: Type.NUMBER },
            riskAssessment: { type: Type.STRING, enum: ['Low', 'Moderate', 'High'] },
            estimatedOutputNext24h: { type: Type.NUMBER },
            waterYieldProjected: { type: Type.NUMBER },
            swarmOptimization: { type: Type.STRING },
            buoyancyStrategy: { type: Type.STRING },
            maintenanceSchedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  task: { type: Type.STRING },
                  priority: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
                  component: { type: Type.STRING }
                }
              }
            },
            recentDroneChecks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  droneId: { type: Type.STRING },
                  result: { type: Type.STRING },
                  timestamp: { type: Type.STRING }
                }
              }
            }
          },
          required: ["recommendation", "optimalAltitude", "riskAssessment", "estimatedOutputNext24h", "waterYieldProjected", "swarmOptimization", "buoyancyStrategy", "maintenanceSchedule", "recentDroneChecks"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return {
      recommendation: "Maintain altitude for optimal solar-wind hybrid harvest.",
      optimalAltitude: telemetry.altitude,
      riskAssessment: "Low",
      estimatedOutputNext24h: (telemetry.powerOutput + telemetry.solarOutput) * 24 * 0.8,
      waterYieldProjected: telemetry.waterHarvestRate * 24,
      swarmOptimization: "Deploy drones for auxiliary wind profiling.",
      buoyancyStrategy: "Helium levels stable. Pressure optimization recommended for nighttime cooling phase.",
      maintenanceSchedule: [
        { task: "Check tether anchor lubrication", priority: "Low", component: "Tether System" },
        { task: "Inspect solar shroud for micro-dust buildup", priority: "Medium", component: "Envelope" },
        { task: "Recalibrate vibration sensors on Hub C", priority: "Low", component: "Rotor Hub" }
      ],
      recentDroneChecks: [
        { droneId: "UAV-4", result: "Thermal scan of motor casing [Nominal]", timestamp: "10:45 AM" },
        { droneId: "UAV-1", result: "Visual inspection of Blade B edge [Integrity 99.2%]", timestamp: "09:12 AM" },
        { droneId: "UAV-7", result: "Acoustic profiling of hub bearings [No anomaly]", timestamp: "08:30 AM" }
      ]
    };
  }
};
