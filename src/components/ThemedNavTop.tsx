import React from 'react';
import {Pressable, StyleSheet, View} from "react-native";
import {Image} from "expo-image";
import {getImageAsset} from "@/utils/Helpers";
import {DrawerActions} from "@react-navigation/native";
import {useNavigation} from "expo-router";

interface IThemedNavTopProps {
    showPrev?: boolean;
}

const ThemedNavTop = ( {showPrev=true}: IThemedNavTopProps )=> {
    const navigation = useNavigation();

    return (
        <View style={styles.containerRoot}>
            { showPrev ?
                <Pressable onPress={() => navigation.goBack()} >
                    {({ pressed }) => (
                        <Image style={styles.ui_nav_img} contentFit='fill' source={getImageAsset('prev',pressed)} />
                    )}
                </Pressable>
                : null
            }
            <Pressable onPress={() => { navigation.dispatch(DrawerActions.toggleDrawer()); }} >
                {({ pressed }) => (
                    <Image style={styles.ui_nav_img} contentFit='fill' source={getImageAsset('menu',pressed)} />
                )}
            </Pressable>
        </View>

    )
}

const styles = StyleSheet.create({
    containerRoot:{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'center',
    },
    ui_nav_img:{
        width: 80,
        height: 40,
        marginLeft: 5,
        marginRight: 5,
    },
});


export default ThemedNavTop;