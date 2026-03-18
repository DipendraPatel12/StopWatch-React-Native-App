import { View, Text } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Timer from '../screens/Timer/Timer';
import StopWatch from '../screens/StopWatch/StopWatch';
import FontAwesome5 from '@react-native-vector-icons/fontawesome5';
const Tab = createBottomTabNavigator();
const HomeTab = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#263238',
          height: 80,
          borderTopWidth: 0,
        },
        tabBarItemStyle: {
          paddingVertical: 10,
        },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'grey',
      }}
    >
      <Tab.Screen
        name="Stopwatch"
        component={StopWatch}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <FontAwesome5
              name="stopwatch"
              size={20}
              color={focused ? 'white' : 'grey'}
              iconStyle="solid"
            />
          ),
        }}
      ></Tab.Screen>
      <Tab.Screen
        name="Timer"
        component={Timer}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <FontAwesome5
              name="hourglass-half"
              size={20}
              color={focused ? 'white' : 'grey'}
              iconStyle="solid"
            />
          ),
        }}
      ></Tab.Screen>
    </Tab.Navigator>
  );
};

export default HomeTab;
