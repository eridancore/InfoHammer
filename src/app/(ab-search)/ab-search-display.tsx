import React, {useEffect, useState} from "react";
import {useLocalSearchParams} from "expo-router";
import {IUnit} from "@/constants/DataScheme";
import {API_URL_MAIN} from "@/constants/OpenHammerApi";
import ThemedUnitDetail from "@/components/ui_unit/ThemedUnitDetail";
import ThemedPreloader from "@/components/ThemedPreloader";

export default function AbSearchDisplay() {
    const [isLoading, setIsLoading] = useState(true);
    const { id } = useLocalSearchParams();
    const [unit, setUnit] = useState<IUnit>();

    async function fetchUnitById(id:string) {
        try {
            setIsLoading(true);
            const response = await fetch(`${API_URL_MAIN}/units/${id}`);
            const unitsJson = await response.json();
            if (!unitsJson){
                return;
            }
            setUnit(unitsJson)
        } catch (error) {
            console.log("An unexpected error occurred : fetch Abilities", error);
        } finally {
            setIsLoading(false);
        }
    }
    useEffect(() => {
        if (!unit)
            fetchUnitById(id as string);
    },[id])

    if (isLoading) return ( <ThemedPreloader/> )
    if (!unit)  return (<></>)
    return ( <ThemedUnitDetail unit={unit}/> );
}