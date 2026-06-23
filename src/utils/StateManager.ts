import { create } from 'zustand';
import {IUnit} from "@/constants/DataScheme";

interface UnitState{
    units: IUnit[];
    setUnits(newUnits:IUnit[]): void;
    getUnitById(id:string):IUnit | undefined;
}

export const useUnitStore = create<UnitState>((set,get) => ({
    units: [],
    setUnits: (newUnits) => set({ units: newUnits }),
    getUnitById: (id:string) => {
        return get().units.find((unit:IUnit) => unit.id === id);
    },
}));

export const useUnitAblStore = create<UnitState>((set,get) => ({
    units: [],
    setUnits: (newUnits) => set({ units: newUnits }),
    getUnitById: (id:string) => {
        return get().units.find((unit:IUnit) => unit.id === id);
    },
}));