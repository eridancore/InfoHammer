import {ScrollView,} from "react-native";
import ThemedInput from "@/components/ThemedInput";
import React, {useEffect, useState} from "react";
import {API_URL_MAIN} from "@/constants/OpenHammerApi";
import Spacer from "@/components/Spacer";
import ThemedCard from "@/components/ThemedCard";
import {router} from 'expo-router';
import {useUnitStore} from "@/utils/StateManager";
import ThemedNavTop from "@/components/ThemedNavTop";
import ThemedScreenF from "@/components/ThemedScreenF";
import ThemedPreloader from "@/components/ThemedPreloader";

export default function UnitSearch() {
    const [isLoading, setIsLoading] = useState(false);
    const [unitName, setUnitName] = useState('');
    const units = useUnitStore((state)=>state.units);
    const setUnits = useUnitStore((state)=>state.setUnits);

    async function fetchUnits() {
        try {
            setIsLoading(true);
            const response = await fetch(`${API_URL_MAIN}/units/search/name/${unitName}?limit=50`);
            const unitsJson = await response.json();
            if (unitsJson?.details=='Not Found'){
                setUnits([])
                return;
            }
            setUnits(unitsJson)
        } catch (error) {
            console.log("An unexpected error occurred : fetch Units", error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        if (unitName)
            fetchUnits();
        else
            setUnits([]);
    },[unitName])

    const getUnitName = (newUnitName:string)=>{
        setUnitName(newUnitName)
    }
    if (isLoading) return (<ThemedPreloader/>)
    return (
            <ThemedScreenF>
                <>
                    <Spacer height={10}/>
                    <ThemedNavTop showPrev={false}/>
                    <Spacer height={10}/>
                    <ThemedInput placeholder='Input unit name...' onCommit={getUnitName}  />
                    <Spacer height={20}/>
                    <ScrollView>
                        {
                            units.map((item)=>(
                                <ThemedCard key={item.id} label={item.faction} name={item.name} onPressCard={()=>(router.push({pathname:'/u-search-display',params:{id:item.id}}))}/>
                            ))
                        }
                    </ScrollView>
                </>
            </ThemedScreenF>
    );
}
