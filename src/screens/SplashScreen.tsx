import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../navigation/types';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SplashScreen'
>;

const SplashScreen = () => {

  const navigation = useNavigation<NavigationProp>();

  const onPressHandler = () => {
    console.log('Saad has pressed TouchableOpacity button');

    navigation.navigate('TimerScreen');
  };

  return (
    <View>
      <Text>Focused time is the best time</Text>

      <TouchableOpacity
        style={{
          height: 50,
          width: 100,
          backgroundColor: 'green',
        }}
        onPress={onPressHandler}
      >
        <Text>Press Here</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({});