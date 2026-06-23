
import React from "react";
import {Stack} from "expo-router";

export default function RootLayout() {
    return (
        <>
           <Stack screenOptions={{
               contentStyle: { backgroundColor: 'transparent'}
           }}>
               <Stack.Screen name='ability-search' options={{title: 'Search Abilities', headerShown: false, contentStyle: { backgroundColor: 'transparent'}}}/>
               <Stack.Screen name='ab-search-display' options={{title: '', headerShown: false, contentStyle: { backgroundColor: 'transparent'}}}/>
           </Stack>
        </>

    );
}
