import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import RegisterUser from './fonts/screens/create.js';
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
          tabBarStyle: { height: 68, paddingTop: 8, paddingBottom: 9, backgroundColor: '#ff0000', borderTopColor: '#e5e9df' },
          tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        }}
      >
        <nav.Screen name='Register' component={RegisterUser} options={{ tabBarLabel: "Register" }}/>
        <nav.Screen name='Results' component={ListResults} options={{ tabBarLabel: "Results" }}/>
      </nav.Navigator>
    </NavigationContainer>
  );
}
