import React, {useState} from 'react';
import {Pressable, StyleSheet, TextInput, View} from "react-native";
import {Image, ImageBackground} from "expo-image";
import {getImageAsset} from "@/utils/Helpers";

interface IThemedInputProps  {
    placeholder?: string;
    value?: string | undefined;
    onCommit?(value:string): void;
}

const ThemedInput = ( {placeholder,value,onCommit}: IThemedInputProps )=> {
    const [text, setText] = useState(value);
    const onInputChange = (newText: string) => {
        setText(newText);
    }
    const onPressInput = () => {
        onCommit && onCommit(text ? text : '')
    }
    const onPressClear = () => {
        onCommit && onCommit('');
        setText('')
    }

    return (
        <>
            <ImageBackground
                source={require('@/assets/images/comp/ui_input3.png')}
                imageStyle={styles.imageBackground2}
                style={styles.inputContainer}
                contentFit='fill'
            >
                <View style={styles.inputContainer2}>
                    <TextInput
                        style={ styles.input }
                        placeholder={placeholder}
                        placeholderTextColor='#5e520c'
                        value={text}
                        onChangeText={(newText)=>{onInputChange(newText)}}
                    />
                    <Pressable onPress={onPressInput}>
                        {({ pressed }) => (
                            <Image style={styles.inputImage} source={getImageAsset('search',pressed)}/>
                        )}
                    </Pressable>
                    <Pressable onPress={onPressClear}>
                        {({ pressed }) => (
                            <Image style={styles.inputImage} source={getImageAsset('clear',pressed)} />
                        )}
                    </Pressable>
                </View>

            </ImageBackground>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 15,
        marginRight: 15,
        zIndex:1,
        paddingVertical:10,
    },
    inputContainer2: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(34,6,6,0.79)',
        marginHorizontal:10,
    },
    input:{
        flex: 1,
        color:'#caab20',
        fontFamily:'DS-Digital',
        fontWeight:700,
        fontSize:20,
    },
    inputImage:{
        width: 40,
        height: 40,
        marginLeft: 5,
        marginRight: 5,
    },
    imageContainer:{
        flexDirection: 'row',
        zIndex:2,
        alignItems: "center",
    },
    imageBackground2:{
        position:"absolute",
    },
});

export default ThemedInput;
