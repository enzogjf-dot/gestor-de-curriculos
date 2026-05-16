import { Curriculo } from '@/types/curriculo';
import { initialCurriculos } from '@/data/curriculos';

const STORAGE_KEY = 'sistema-curriculos';

function isClient() {
  return typeof window !== 'undefined';
}

export function getStoredCurriculos(): Curriculo[] {
  if (!isClient()) {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as Curriculo[];
    }
  } catch {
    return initialCurriculos;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialCurriculos));
  return initialCurriculos;
}

export function saveCurriculos(curriculos: Curriculo[]) {
  if (!isClient()) {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculos));
}

export function createCurriculo(curriculo: Curriculo): Curriculo[] {
  const current = getStoredCurriculos();
  const next = [curriculo, ...current];
  saveCurriculos(next);
  return next;
}

export function getCurriculoById(id: string): Curriculo | undefined {
  if (!isClient()) {
    return undefined;
  }
  return getStoredCurriculos().find((item) => item.id === id);
}
