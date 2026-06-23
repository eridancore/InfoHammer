
import React from "react";
import {Stack} from "expo-router";

export default function RootLayout() {
    return (
        <>
           <Stack screenOptions={{
               contentStyle: { backgroundColor: 'transparent'}
           }}>
               <Stack.Screen name='index' options={{title: 'Search Units', headerShown: false, contentStyle: { backgroundColor: 'transparent'}}}/>
               <Stack.Screen name='u-search-display' options={{headerShown: false, contentStyle: { backgroundColor: 'transparent'}}}/>
           </Stack>
        </>

    );
}
