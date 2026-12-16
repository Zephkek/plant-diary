import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Plant } from '@/types';
import { keepPhoto } from '@/utils/photos';

const STORAGE_KEY = 'plant-diary/plants';

type NewPlant = Omit<Plant, 'id'>;

type PlantsContextValue = {
  plants: Plant[];
  loaded: boolean;
  addPlant: (data: NewPlant) => void;
  waterPlant: (id: string) => void;
  removePlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextValue | null>(null);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((json) => {
      setPlants(json ? JSON.parse(json) : []);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
    }
  }, [plants, loaded]);

  async function addPlant(data: NewPlant) {
    const photoUri = data.photoUri && (await keepPhoto(data.photoUri));
    const newPlant: Plant = { ...data, id: Date.now().toString(), photoUri };
    setPlants((current) => [newPlant, ...current]);
  }

  function waterPlant(id: string) {
    setPlants((current) =>
      current.map((plant) => (plant.id === id ? { ...plant, lastWatered: Date.now() } : plant)),
    );
  }

  function removePlant(id: string) {
    setPlants((current) => current.filter((plant) => plant.id !== id));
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
