import React from 'react';
import {StyleSheet, Text, View, ViewProps} from "react-native";
import {IAbility} from "@/constants/DataScheme";
import {LinearGradient} from "expo-linear-gradient";
import {tableRowWidth} from "@/constants/Dimensions";

interface IThemedAbilitiesProps extends ViewProps {
    abilitiesList: Array<IAbility>;
}

const ThemedAbilities = ({abilitiesList}:IThemedAbilitiesProps)=> {
    return (
        <View>
            {
                abilitiesList.map((oneAbility,index)=>(
                    <View key={oneAbility.name+index} style={{flex:1, borderColor:'#a55920',borderWidth:1,padding:1,marginBottom:4, width:tableRowWidth}}>
                        <View style={{borderColor:'#884819',borderWidth:1, padding:2}}>
                            <LinearGradient colors={['rgba(161,94,25,0.78)', 'transparent']} >
                                <Text style={[styles.abilityHeaderText,{paddingHorizontal:5,paddingVertical:1}]}>
                                    {oneAbility.name}
                                </Text>
                            </LinearGradient>
                        </View>

                        <Text style={[styles.abilityText,{paddingHorizontal:5,paddingVertical:1, backgroundColor:'rgba(80,62,62,0.71)'}]}>
                            {oneAbility.description}
                        </Text>
                    </View>
                ))
            }
        </View>

    )
}

const styles = StyleSheet.create({
    abilityHeaderText:{
        fontFamily:'DS-Digital',
        color:'#f1c4a4',
        fontSize:16,
    },
    abilityText:{
        color:'#9c6942',
        fontSize:15,
        fontWeight:'bold',
        fontFamily:'Agency FB',
    },
});

export default ThemedAbilities;