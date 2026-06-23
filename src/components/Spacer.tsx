import React from 'react';
import {View} from "react-native";
import {ViewStyle} from "react-native/Libraries/StyleSheet/StyleSheetTypes";

interface ISpacerProps  {
    width?: ViewStyle["width"];
    height? : ViewStyle['height'];
}

const Spacer = ({width = '100%', height = 40}: ISpacerProps)=> {
    return (
        <View
            style={ { width, height } }
        />
    )
}

export default Spacer;