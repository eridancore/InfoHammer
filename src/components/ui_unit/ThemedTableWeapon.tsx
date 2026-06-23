import React from 'react';
import {StyleSheet, Text, View, ViewProps} from "react-native";
import {ImageBackground} from "expo-image";
import {IWeapon} from "@/constants/DataScheme";
import {tableRowWidth} from "@/constants/Dimensions";

interface IThemedTableWeaponProps extends ViewProps {
    type: string;
    weapons: Array<IWeapon>;
}

const ThemedTableWeapon = ({type,weapons}:IThemedTableWeaponProps)=> {

    return (
        <View style={styles.container}>
            <ImageBackground source={require('@/assets/images/comp/ui_table_header.png')} contentFit='fill' style={styles.tableRowHeader}>
                <Text style={styles.tableTextType}> { type } </Text>
                <Text style={styles.tableText}> A </Text>
                <Text style={styles.tableText}> { type==='ranged' ? 'BS' : 'WS' } </Text>
                <Text style={styles.tableText}> S </Text>
                <Text style={styles.tableText}> Ap </Text>
                <Text style={styles.tableText}> D </Text>
            </ImageBackground>
            {
                weapons.map((oneWeapon,index)=>(
                    <View key={oneWeapon.name+index}>
                        <View style={[styles.tableRow, index % 2 === 0 ? styles.tableRowNTH1 : styles.tableRowNTH2]}>
                            <Text style={styles.tableTextType}> { oneWeapon.name } </Text>
                            <Text style={styles.tableText}> { oneWeapon.A } </Text>
                            <Text style={styles.tableText}> { type==='ranged' ? oneWeapon.BS : oneWeapon.WS } </Text>
                            <Text style={styles.tableText}> { oneWeapon.S } </Text>
                            <Text style={styles.tableText}> { oneWeapon.AP } </Text>
                            <Text style={styles.tableText}> { oneWeapon.D } </Text>
                        </View>
                        <View style={[styles.tableRow, index % 2 === 0 ? styles.tableRowNTH1 : styles.tableRowNTH2]}>
                            <Text style={styles.tableTextKeyword}> { oneWeapon.Keywords } </Text>
                        </View>
                    </View>
                ))
            }
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    tableRowHeader:{
        flexDirection:'row',
        width:tableRowWidth,
        minHeight:30,
        justifyContent:'space-between',
        alignItems:'center',
        paddingLeft:10,
        paddingRight:10,
    },
    tableRow:{
        flexDirection:'row',
        width:tableRowWidth,
        minHeight:18,
        justifyContent:'space-between',
        alignItems:'center',
        paddingLeft:10,
        paddingRight:10,
    },
    tableRowNTH1:{
        backgroundColor: 'rgba(27,2,2,0.69)'
    },
    tableRowNTH2:{
        backgroundColor: 'rgba(57,47,47,0.66)'
    },
    tableTextType:{
        fontFamily:'DS-Digital',
        color:'#f1c4a4',
        fontSize:15,
        width:'50%'
    },
    tableText:{
        fontFamily:'DS-Digital',
        color:'#f1c4a4',
        fontSize:14,
        width:'10%',
        textAlign:'center'
    },
    tableTextKeyword:{
        color:'#f1c4a4',
        fontSize:10,
        fontStyle:'italic',
        textAlign:'center'
    }
});

export default ThemedTableWeapon;