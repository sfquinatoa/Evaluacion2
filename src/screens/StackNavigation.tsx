import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { PRIMARY_COLOR } from '../commons/constant';
import { LoginScreen } from './LoginScreen';
import { Screen2 } from './Screen2';
import { Screen3 } from './Screen3';
import Screen4 from './Screen4';



const Stack = createStackNavigator ();
export const StackNavigator =() =>{
    return (
    <Stack.Navigator screenOptions={{
    cardStyle:{
        backgroundColor: PRIMARY_COLOR
    }
    }}>
        <Stack.Screen name= "Login" options={{headerShown: false}} component = {LoginScreen}/>
        <Stack.Screen name= "Screen2" options={{headerShown: false}} component = {Screen2}/>
        <Stack.Screen name= "Screen3" options={{headerShown: false}} component = {Screen3}/>
        <Stack.Screen name= "Screen4" options={{headerShown: false}} component = {Screen4}/>
    
        </Stack.Navigator>)
}