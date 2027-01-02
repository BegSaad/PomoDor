import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SettingScreen from '../screens/SettingScreen';
import SplashScreen from '../screens/SplashScreen';
import TimerScreen from '../screens/TimerScreen';

import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppStack = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SplashScreen"
       screenOptions={{
      headerShown: false,
    }}
      >
        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
        />
        <Stack.Screen
          name="TimerScreen"
          component={TimerScreen}
        />

        <Stack.Screen
          name="SettingScreen"
          component={SettingScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppStack;