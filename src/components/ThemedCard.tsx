import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View, ViewProps} from "react-native";
import {ImageBackground} from "expo-image";
import Spacer from "@/components/Spacer";
import { cardLabelWidth, cardTextWidth, inWidth} from "@/constants/Dimensions";

interface IThemedCardProps extends ViewProps {
    name:string;
    label?:string;
    onPressCard?(): void;
}

const ThemedCard = ({name,label,onPressCard}:IThemedCardProps)=> {

    return (
        <>
            <TouchableOpacity onPress={onPressCard}>
                <View style={ styles.card } >
                    <ImageBackground source={require('@/assets/images/comp/ui_card_up.png')} contentFit='fill'>
                        <View style={ [{alignItems:'flex-end', justifyContent:'center', paddingRight:10, width:inWidth, height:30 }] }>
                            <Text style={{maxWidth:cardLabelWidth,  fontFamily:'DS-Digital', color:'#fff', fontSize:14}}>
                                {label}
                            </Text>
                        </View>
                    </ImageBackground>

                    <ImageBackground source={require('@/assets/images/comp/ui_card_centr.png')} contentFit='fill'>
                        <View style={ [{alignItems:'center', justifyContent:'center', width:inWidth, height:40 }] }>
                            <Text style={{maxWidth:cardTextWidth, fontFamily:'Agency FB', color:'#ff6a05ff', fontSize:21}}>
                                {name}
                            </Text>
                        </View>
                    </ImageBackground>

                    <ImageBackground source={require('@/assets/images/comp/ui_card_down.png')} contentFit='fill'>
                        <View style={ [{justifyContent:'center', width:inWidth, height:10 }] }>
                        </View>
                    </ImageBackground>
                </View>
            </TouchableOpacity>
            <Spacer height={5}/>
        </>


    )
}

const styles = StyleSheet.create({
    card: {
        flex:1
    },

});

export default ThemedCard;