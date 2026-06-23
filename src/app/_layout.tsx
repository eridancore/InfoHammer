import {Drawer} from "expo-router/drawer";
import React from "react";
import {ThemedDrawer} from "@/components/ThemedDrawer";

export default function RootLayout() {

    return (
          <Drawer
              drawerContent={(props) => <ThemedDrawer {...props} />}
              screenOptions={{
                  drawerPosition:'right',
                  drawerActiveBackgroundColor: '#800c0c',
                  drawerActiveTintColor: '#dda52d',
                  drawerInactiveTintColor: '#808080',
              }}
          >
              <Drawer.Screen name='(u-search)' options={{title: 'Search Units by Name', headerShown: false}} ></Drawer.Screen>
              <Drawer.Screen name='(ab-search)' options={{title: 'Search Units by Abilities', headerShown: false}} ></Drawer.Screen>
          </Drawer>
    );
}