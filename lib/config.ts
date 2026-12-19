export const CONFIG = {
  targetUtilisation: 0.70,
  minimumInstances: 1,
  scaleUpDelayHours: 1,
  hoursPerMonth: 720,
  daysPerMonth: 30,
  prices: {
    small: 4,
    medium: 8,
    large: 16,
    paas: 6,
    saasPerUser: 150,
    storagePerGb: 2,
    transferPerGb: 5,
    onPremiseCapital: 240000,
    onPremiseLifeMonths: 36,
    onPremiseMonthlyUpkeep: 3000,
    reservedDiscount: 0.40
  },
  capacity: { small: 100, medium: 200, large: 400, paas: 150, onPremise: 400 }
} as const;
export const TRAFFIC_TEMPLATES: Record<string, number[]> = {
  'college ERP': [8,5,3,2,2,5,15,35,55,70,85,95,90,80,75,88,100,92,65,40,25,18,12,8],
  'food delivery': [12,8,5,4,5,10,18,25,30,28,35,55,75,65,48,42,50,72,95,100,82,55,30,18],
  'steady workload': [40,38,36,35,36,40,45,50,55,58,60,62,60,58,56,55,58,62,60,55,50,48,45,42]
};
