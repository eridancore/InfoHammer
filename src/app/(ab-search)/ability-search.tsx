import {ScrollView} from "react-native";
import Spacer from "@/components/Spacer";
import ThemedNavTop from "@/components/ThemedNavTop";
import ThemedInput from "@/components/ThemedInput";
import React, {useEffect, useState} from "react";
import {API_URL_MAIN} from "@/constants/OpenHammerApi";
import {IUnit} from "@/constants/DataScheme";
import {useUnitAblStore} from "@/utils/StateManager";
import ThemedCard from "@/components/ThemedCard";
import {router} from "expo-router";
import ThemedScreenF from "@/components/ThemedScreenF";
import ThemedPreloader from "@/components/ThemedPreloader";

export default function AbilitySearch() {
    const [isLoading, setIsLoading] = useState(false);
    const [abilityName, setAbilityName] = useState('');
    const units = useUnitAblStore((state)=>state.units);
    const setUnits = useUnitAblStore((state)=>state.setUnits);

    async function fetchAbilities() {
        try {
            setIsLoading(true)
            const response = await fetch(`${API_URL_MAIN}/abilities/search/${abilityName}?limit=50`);
            const unitsJson = await response.json();
            if (!unitsJson?.results){
                setUnits([])
                return;
            }
            //const abilityList = unitsJson.results.flatMap((unit:IUnit)=>(unit.abilities))
            const unitsAbl = unitsJson.results.map(({ unit_name,unit_id,...rest }:any)=>({ name:unit_name, id:unit_id, type:'',special_rules:[],keywords:[],invuln_save:null,transport:null,points:{},stats:{},weapons:{}, ...rest } as IUnit));
            setUnits(unitsAbl)
        } catch (error) {
            console.log("An unexpected error occurred : fetch Abilities", error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        if (abilityName)
            fetchAbilities();
        else
            setUnits([]);
    },[abilityName])

    const getAbilityName = (newAbilityName:string)=>{
        setAbilityName(newAbilityName)
    }

    if(isLoading) return (<ThemedPreloader/>)
    return (
        <ThemedScreenF>
            <>
                <Spacer height={10}/>
                <ThemedNavTop showPrev={false}/>
                <Spacer height={10}/>
                <ThemedInput placeholder='Input part of text ability...' onCommit={getAbilityName}  />
                <Spacer height={20}/>
                <ScrollView>
                    {
                        units.map((item)=>(
                            <ThemedCard key={item.id} label={abilityName + ' -> ' + item.faction} name={item.name} onPressCard={()=>(router.push({pathname:'/ab-search-display',params:{id:item.id}}))}/>
                        ))
                    }
                </ScrollView>
            </>
        </ThemedScreenF>

    );
}