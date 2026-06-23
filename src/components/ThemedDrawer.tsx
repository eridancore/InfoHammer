import {DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList} from "@react-navigation/drawer";
import {ImageBackground} from "expo-image";
import {StyleSheet} from "react-native";
import React from "react";

export const ThemedDrawer = (props: DrawerContentComponentProps)=> {
    return (
        <ImageBackground
            source={require('@/assets/images/background_menu.png')}
            imageStyle={styles.imageBackground2}
            contentFit='fill'
            style={styles.imageContainer}
        >
            <DrawerContentScrollView {...props}>
                <DrawerItemList {...props} />
            </DrawerContentScrollView>
        </ImageBackground>

    );
}


const styles = StyleSheet.create({
    imageContainer:{
        flex: 1,
        zIndex:2,

    },
    imageBackground2:{
        position:"absolute",
        height: '100%',
        width: '100%',
        alignItems: "center",
    },
});

