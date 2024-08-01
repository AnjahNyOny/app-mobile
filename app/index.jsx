import { View, Text } from 'react-native'
import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import Home from './home';
import Ionicons from 'react-native-vector-icons/Ionicons' 
import Message from './reservation';
import Reservation from './reservation';
import Client from './client';
import List from './List';

export default function index() {
    const Tab = createBottomTabNavigator();
    
  return (
    <Tab.Navigator
        initialRouteName='home'
        screenOptions={{
            tabBarActiveTintColor: "#e91e63",
            headerShown: false,
        }}
    >
        <Tab.Screen
            name='home'
            component={Home}
            options={{
                tabBarLabel: 'Tableau de bord',
                tabBarIcon: ({color, size})=>(
                    <Ionicons name="stats-chart" size={size} color='#125869'/>
                ),
            }}
        />
        <Tab.Screen
            name='contact'
            component={Reservation}
            options={{
                tabBarLabel: 'Chambres',
                tabBarIcon: ({color, size})=>(
                    <Ionicons name="home" size={size} color='#125869'/>
                ),
            }}
        />
        <Tab.Screen
            name='message'
            component={Client}
            options={{
                tabBarLabel: 'Client',
                tabBarIcon: ({color, size})=>(
                    <Ionicons name="person-sharp" size={size} color='#125869'/>
                ),
                
            }}
        />
        <Tab.Screen
            name='settings'
            component={List}
            options={{
                tabBarLabel: 'Réservation',
                tabBarIcon: ({color, size})=>(
                    <Ionicons name="cart-sharp" size={size} color='#125869'/>
                ),
                tabBarBadge: 1
            }}
        />
    </Tab.Navigator>
  )
}