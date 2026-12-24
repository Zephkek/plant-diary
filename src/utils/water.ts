import { Plant } from '@/types';

export const DAY = 24 * 60 * 60 * 1000;

export function needsWater(plant: Plant) {
  return Date.now() - plant.lastWatered > plant.everyDays * DAY;
}

export function nextWatering(plant: Plant) {
  return plant.lastWatered + plant.everyDays * DAY;
}

export function waterLevel(plant: Plant) {
  if (needsWater(plant)) return 0;
  const timeLeft = nextWatering(plant) - Date.now();
  return Math.round((timeLeft / (plant.everyDays * DAY)) * 100);
}

export function waterText(plant: Plant) {
  if (needsWater(plant)) return 'Needs water';
  const timeLeft = nextWatering(plant) - Date.now();
  const days = Math.ceil(timeLeft / DAY);
  if (days === 1) return 'Water in 1 day';
  return `Water in ${days} days`;
}

export function dateText(time: number) {
  return new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}
