import React from "react";
import {useLocalSearchParams} from "expo-router";
import {useUnitStore} from "@/utils/StateManager";
import {IUnit} from "@/constants/DataScheme";
import ThemedUnitDetail from "@/components/ui_unit/ThemedUnitDetail";

export default function USearchDisplay() {
    const { id } = useLocalSearchParams();
    const getUnitById = useUnitStore( (state)=>state.getUnitById );
    const unit:IUnit|undefined = getUnitById(id as string);

    if (!unit) {
        return (<></>)
    }

    return (
        <ThemedUnitDetail unit={unit}/>
    );
}