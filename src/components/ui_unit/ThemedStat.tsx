import React from 'react';
import {TextProps, Text, StyleSheet, View} from "react-native";
import {ImageBackground} from "expo-image";
import Spacer from "@/components/Spacer";

interface IThemedStatProps extends TextProps {
    label?: string;
    text: string;
}

const ThemedStat = ( {label, text}: IThemedStatProps )=> {
    const needLabel =  label != undefined;

    return (
        <View style={styles.containerRoot}>
            {
                needLabel ?
                <ImageBackground source={require('@/assets/images/comp/ui_card_char_title.png')} contentFit='fill' style={styles.containerLabel}>
                    <Text style={styles.label}>
                        { label }
                    </Text>
                </ImageBackground> : <></>
            }
            <Spacer height={5}></Spacer>
            <ImageBackground source={require('@/assets/images/comp/ui_card_char_body.png')} contentFit='fill' style={styles.containerText}>
                <Text style={styles.text}>
                    { text }
                </Text>
            </ImageBackground>
        </View>

    )
}

const styles = StyleSheet.create({
    containerRoot:{
        paddingHorizontal:4
    },
    containerText:{
        alignItems:'center',
        justifyContent:'center',
        width:50,
        height:50,
    },
    containerLabel:{
        alignItems:'center',
        justifyContent:'center',
        width:50,
        height:30,
    },
    text:{
        fontFamily:'DS-Digital',
        color:'#ff6a05ff',
        fontSize:22,
        fontWeight:'bold',
    },
    label:{
        fontFamily:'Agency FB',
        color:'#ffc7a2',
        fontSize:18,
    },
});


export default ThemedStat;