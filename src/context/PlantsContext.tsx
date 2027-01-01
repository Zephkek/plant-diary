import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Plant } from '@/types';
import { planReminders } from '@/utils/reminders';

const STORAGE_KEY = 'plant-diary/plants';

type PlantsContextValue = {
  plants: Plant[];
  loaded: boolean;
  addPlant: (plant: Plant) => void;
  waterPlant: (id: string) => void;
  removePlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextValue | null>(null);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((text) => {
      if (text) setPlants(JSON.parse(text));
      setLoaded(true);
    });
  }, []);

  function savePlants(newList: Plant[]) {
    setPlants(newList);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    planReminders(newList);
  }

  function addPlant(plant: Plant) {
    savePlants([plant, ...plants]);
  }

  function waterPlant(id: string) {
    const newList = plants.map((plant) => {
      if (plant.id === id) return { ...plant, lastWatered: Date.now() };
      return plant;
    });
    savePlants(newList);
  }

  function removePlant(id: string) {
    const newList = plants.filter((plant) => plant.id !== id);
    savePlants(newList);
  }

  return (
    <PlantsContext.Provider value={{ plants, loaded, addPlant, waterPlant, removePlant }}>
      {children}
    </PlantsContext.Provider>
  );
}

export function usePlants() {
  const context = useContext(PlantsContext);
  if (!context) {
    throw new Error('usePlants() must be used inside <PlantsProvider>');
  }
  return context;
}
