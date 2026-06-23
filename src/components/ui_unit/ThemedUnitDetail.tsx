import React from 'react';
import {ScrollView, StyleSheet, Text, TextProps} from "react-native";
import {ImageBackground} from "expo-image";
import Spacer from "@/components/Spacer";
import {containerWidth, inWidth} from "@/constants/Dimensions";
import ThemedNavTop from "@/components/ThemedNavTop";
import ThemedStatPanel from "@/components/ui_unit/ThemedStatPanel";
import ThemedCustomDataList from "@/components/ThemedCustomDataList";
import {getGeneralInfo} from "@/utils/Helpers";
import ThemedTableWeapon from "@/components/ui_unit/ThemedTableWeapon";
import ThemedAbilities from "@/components/ui_unit/ThemedAbilities";
import {IUnit} from "@/constants/DataScheme";
import ThemedScreenF from "@/components/ThemedScreenF";

interface IThemedUnitDetailProps extends TextProps {
    unit: IUnit;
}

const ThemedUnitDetail = ( {unit}: IThemedUnitDetailProps )=> {
    return (
        <ThemedScreenF>
            <Spacer height={10}/>
            <ThemedNavTop/>
            <Spacer height={15}/>
            <ImageBackground source={require('@/assets/images/comp/ui_title.png')} contentFit='fill' style={styles.titleImageContainer}>
                <Text style={styles.titleText}>
                    { unit.name }
                </Text>
            </ImageBackground>
            <Spacer height={10}/>
            <ThemedStatPanel stats={unit.stats}/>
            <Spacer height={10}/>
            <ThemedCustomDataList displayOptions={{color:'rgba(198,19,33,0.78)'}} dataList={getGeneralInfo(unit)}/>
            <Spacer height={10}/>
            <ScrollView >
                <ThemedTableWeapon type='ranged' weapons={unit.weapons.ranged}/>
                <Spacer height={5}/>
                <ThemedTableWeapon type='melee' weapons={unit.weapons.melee}/>
                <Spacer height={10}/>
                <ThemedAbilities abilitiesList={unit.abilities}/>
                <Spacer height={10}/>
                <ThemedCustomDataList title='Special rules' displayOptions={{color:'rgba(174,157,21,0.78)',justify:'flex-start'}} dataList={unit.special_rules}/>
                <Spacer height={10}/>
                <ThemedCustomDataList title='Keywords' displayOptions={{color:'rgba(174,75,21,0.78)',justify:'flex-start'}} dataList={unit.keywords}/>
            </ScrollView>
        </ThemedScreenF>

    )
}

const styles = StyleSheet.create({
    titleImageContainer:{
        alignItems:'center',
        justifyContent:'center',
        paddingRight:10,
        width:containerWidth,
        minHeight:30
    },
    titleText:{
        maxWidth:inWidth,
        fontFamily:'Agency FB',
        color:'#ff6a05ff',
        fontSize:20
    },
    tableHeader:{
        flexDirection:'row',
        width:containerWidth,
        minHeight:30,
        justifyContent:'space-between',
        alignItems:'center',
        paddingLeft:10,
    }
});


export default ThemedUnitDetail;