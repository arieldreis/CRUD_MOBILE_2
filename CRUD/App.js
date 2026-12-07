import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import FormClient from './fonts/screens/FormClient.js';
import Edit from './fonts/screens/edit.js';
import ListResults from './fonts/screens/See.js';

const nav = createBottomTabNavigator();

export default function App() {
    return (
    <NavigationContainer>
      <StatusBar barStyle='dark-content'/>
      <nav.Navigator
        initialRouteName="Register"
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#ffffff',
          tabBarInactiveTintColor: '#ffffff',
          tabBarStyle: { height: 68, paddingTop: 8, paddingBottom: 9, backgroundColor: '#3355aa', borderTopColor: '#e5e9df' },
          tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        }}
      >
        <nav.Screen name='Register' component={FormClient} options={{ tabBarLabel: "Register" }}/>
        <nav.Screen name='Results' component={ListResults} options={{ tabBarLabel: "List" }}/>
        <nav.Screen  name='Edit' component={Edit} options={{ tabBarLabel: "Edit" }}/>
      </nav.Navigator>
    </NavigationContainer>
  );
}
