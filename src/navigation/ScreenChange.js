import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import Home from '../screens/Home';
import Login from '../screens/Login';
import Signup from '../screens/Signup';
import Profile from '../screens/Profile';
import RecScreen from '../screens/RecScreen';
import AddRec from '../component/AddRec'


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator
function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home-outline';
          } else if (route.name === 'Login') {
            iconName = 'log-in-outline';
          } else if (route.name === 'Add Recipe') {
            iconName = 'add-circle-outline';
          } else if (route.name === 'Signup') {
            iconName = 'person-add-outline';
          } else if (route.name === 'Profile') {
            iconName = 'person-circle-outline';
          } else if (route.name === 'RecScreen') {
            iconName = 'person-circle-outline';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'grey',
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      {/* <Tab.Screen name="Login" component={Login} /> */}
      <Tab.Screen name="Add Recipe" component={AddRec} />
      {/* <Tab.Screen name="Signup" component={Signup} /> */}
      <Tab.Screen name="Profile" component={Profile} />
      {/* <Tab.Screen name="RecScreen" component={RecScreen} /> */}
    </Tab.Navigator>
  );
}

// Stack Navigator
const ScreenChange = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Step 1: Login first */}
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Signup" component={Signup} />

        {/* Step 2: After login, show bottom tabs */}
        <Stack.Screen name="BottomTabs" component={BottomTabs} />

        {/* Extra Screens */}
        <Stack.Screen name="RecScreen" component={RecScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default ScreenChange;
