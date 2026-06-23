import {StyleSheet,  View} from "react-native";
import React from "react";
import {ImageBackground} from "expo-image";
import {getSaveInsetsViewStyle} from "@/utils/Helpers";

interface IThemedScreenProps {
    children?: React.ReactNode | undefined;
}

export default function ThemedScreenF({children}:IThemedScreenProps) {
    const insetsStyle = getSaveInsetsViewStyle();
    return (
        <View style={[styles.rootContainer, insetsStyle]}>
            <ImageBackground
                source={require('@/assets/images/background_mech.png')}
                contentFit='fill'
                style={styles.backgroundImageContainer}
            >
                {children}
            </ImageBackground>
        </View>
    );
}


const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        backgroundColor: "#000000",
    },
    backgroundImageContainer: {
        flex: 1,
        alignItems:'center'
    },
});