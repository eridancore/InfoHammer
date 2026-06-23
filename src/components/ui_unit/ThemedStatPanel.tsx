import React from 'react';
import {TextProps, View} from "react-native";
import {IStats} from "@/constants/DataScheme";
import ThemedStat from "@/components/ui_unit/ThemedStat";

interface IThemedStatPanelProps extends TextProps {
    stats:IStats;
}

const ThemedStatPanel = ( {stats}: IThemedStatPanelProps )=> {
    return (
        <View style={{ flexDirection:'row', alignItems:'center', justifyContent:'center' }}>
            <ThemedStat text={stats.M as string} label='M'/>
            <ThemedStat text={stats.T as string} label='T'/>
            <ThemedStat text={stats.SV as string} label='Sv'/>
            <ThemedStat text={stats.W as string} label='W'/>
            <ThemedStat text={stats.LD as string} label='Ld'/>
            <ThemedStat text={stats.OC as string} label='Oc'/>
        </View>

    )
}



export default ThemedStatPanel;