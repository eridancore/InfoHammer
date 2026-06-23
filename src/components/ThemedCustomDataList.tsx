import React from 'react';
import {ColorValue, StyleSheet, Text, View} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import {tableRowWidth} from "@/constants/Dimensions";
import {FlexStyle} from "react-native/Libraries/StyleSheet/StyleSheetTypes";

interface IDisplayOptions {
    justify?: 'flex-start' | 'flex-end' | 'center';
    showTitle: boolean;
    color: ColorValue;
}

const defaultDisplayOptions = {
    justify: 'center',
    showTitle: true,
    color: 'rgba(161,94,25,0.78)'
}

interface IThemedCustomDataListProps  {
    displayOptions?: Partial<IDisplayOptions>;
    title?: string;
    dataList: Array<string>;
    processFunc?():void;
}

const ThemedCustomDataList = ({displayOptions,title,dataList,processFunc}:IThemedCustomDataListProps)=> {
    const options = {...defaultDisplayOptions, ...displayOptions}
    return (
        <View>
            { dataList&&title&&options.showTitle ? <Text style={styles.title}> {title} </Text> : null }
            {
                dataList ?
                    <View style={[styles.container, { justifyContent: options.justify as FlexStyle['justifyContent'] } ]}>
                    {
                        dataList.map((item,index)=>(
                            <LinearGradient style={styles.block} key={item+index} colors={[options.color, 'transparent']} >
                                <Text style={styles.text}> {item} </Text>
                            </LinearGradient>
                        ))
                    }
                    </View>
                    : null
            }
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flexDirection: "row",
        flexWrap: 'wrap',
        maxWidth: tableRowWidth,
    },
    block:{
        borderRadius:5,
        marginHorizontal:4,
        padding:4,
    },
    text:{
        fontFamily:'Agency FB',
        color:'#dcbaa5',
        fontSize:16,
    },
    title:{
        fontFamily:'DS-Digital',
        color:'#f1c4a4',
        fontSize:16,
        paddingBottom:4
    },
});

export default ThemedCustomDataList;