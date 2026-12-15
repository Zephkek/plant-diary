import { Plant } from '@/types';

export const DAY = 24 * 60 * 60 * 1000;

export function needsWater(plant: Plant) {
  return Date.now() - plant.lastWatered > plant.everyDays * DAY;
}

export function nextWatering(plant: Plant) {
  return plant.lastWatered + plant.everyDays * DAY;
}

export function waterLevel(plant: Plant) {
  const timeLeft = nextWatering(plant) - Date.now();
  const level = (timeLeft / (plant.everyDays * DAY)) * 100;
  return Math.max(0, Math.round(level));
}

export function waterText(plant: Plant) {
  if (needsWater(plant)) return 'Needs water';
  const days = Math.ceil((nextWatering(plant) - Date.now()) / DAY);
  return days === 1 ? 'Water in 1 day' : `Water in ${days} days`;
}
