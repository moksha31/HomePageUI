import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomTabParamList } from './types';
import { ImagePath } from '../assets/images/Imagepath';
import { FontFamily } from '../assets/fonts/FontFamily';

import Home from '../screens/Home/Home';
import People from '../screens/People/People';
import Timeline from '../screens/Timeline/Timeline';
import Profile from '../screens/Profile/Profile';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => {
          let iconSource;

          if (route.name === 'Home') {
            iconSource = ImagePath.homeSelectedIcon;
          } else if (route.name === 'People') {
            iconSource = ImagePath.peopleUnselectedIcon;
          } else if (route.name === 'Timeline') {
            iconSource = ImagePath.timelineIcon;
          } else if (route.name === 'Profile') {
            iconSource = ImagePath.profileIcon;
          }

          return (
            <View style={styles.iconWrapper}>
              {focused && <View style={styles.activeBar} />}
              <Image
                source={iconSource}
                style={[
                  styles.tabIcon,
                  { opacity: focused ? 1 : 0.5 },
                ]}
                resizeMode="contain"
              />
            </View>
          );
        },
        tabBarActiveTintColor: '#034175',
        tabBarInactiveTintColor: '#000000',
        tabBarLabelStyle: {
          fontFamily: FontFamily.medium,
          fontSize: 12,
          paddingBottom: 5,
          marginTop: 2
        },
        tabBarStyle: {
          height: 65,
          paddingTop: 5,
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="People" component={People} />
      <Tab.Screen name="Timeline" component={Timeline} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabIcon: {
    width: 28,
    height: 28,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
  },
  activeBar: {
    position: 'absolute',
    top: -8,
    width: 50,
    height: 4,
    backgroundColor: '#034175',
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
});
