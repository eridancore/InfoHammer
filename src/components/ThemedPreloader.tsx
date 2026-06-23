import {ActivityIndicator, Text} from "react-native";
import React from "react";
import ThemedScreenF from "@/components/ThemedScreenF";
import {cardTextWidth} from "@/constants/Dimensions";

export default function ThemedPreloader() {
    return (
        <ThemedScreenF>
            <Text style={{paddingTop:50,maxWidth:cardTextWidth, fontFamily:'Agency FB', color:'#ff6a05ff', fontSize:21}}>... AWAITING DATA ...</Text>
            <ActivityIndicator style={{justifyContent:'center', alignItems:'center', height:200, width:200}} size='large' color='rgba(174,75,21,0.78)' />
        </ThemedScreenF>
    );
}
