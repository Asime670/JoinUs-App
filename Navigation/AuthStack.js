// // import React from 'react';
// // import { createStackNavigator } from '@react-navigation/stack';
// // import GetStartedScreen from '../screens/GetStartedScreen';
// // import LoginScreen from '../screens/LoginScreen';
// // import SignupScreen from '../screens/SignupScreen';

// // const Stack = createStackNavigator();

// // export default function AppNavigator() {
// //   return (
// //     <Stack.Navigator screenOptions={{ headerShown: false }}>
// //       <Stack.Screen name="GetStarted" component={GetStartedScreen} />
// //       <Stack.Screen name="Login" component={LoginScreen} />
// //       <Stack.Screen name="Signup" component={SignupScreen} />
// //     </Stack.Navigator>
// //   );
// // }
// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';
// import GetStartedScreen from '../screens/GetStartedScreen';
// import LoginScreen from '../screens/LoginScreen';
// import SignupScreen from '../screens/SignupScreen';

// const Stack = createStackNavigator();

// export default function AppNavigator() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="GetStarted" component={GetStartedScreen} />
//       <Stack.Screen name="Login" component={LoginScreen} />
//       <Stack.Screen name="Signup" component={SignupScreen} />
//     </Stack.Navigator>
//   );
// }

// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { View, Text } from 'react-native';

// // Import your pages
// import HomePage from './screens/HomePage';
// import ProfilePage from './screens/ProfilePage';
// import CommunityPage from './screens/CommunityPage';
// import SettingsPage from './screens/SettingsPage';

// const Tab = createBottomTabNavigator();

// const App = () => {
//   return (
//     <NavigationContainer>
//       <Tab.Navigator
//         screenOptions={({ route }) => ({
//           headerShown: false,
//           tabBarIcon: ({ focused, color, size }) => {
//             let iconName;

//             if (route.name === 'Home') {
//               iconName = focused ? 'home' : 'home-outline';
//             } else if (route.name === 'Profile') {
//               iconName = focused ? 'person' : 'person-outline';
//             } else if (route.name === 'Settings') {
//               iconName = focused ? 'settings' : 'settings-outline';
//             } else if (route.name === 'Community') {
//               iconName = focused ? 'people' : 'people-outline';
//             }

//             return (
//               <View
//                 style={{
//                   width: 48,
//                   height: 48,
//                   borderRadius: 24,
//                   backgroundColor: focused ? '#5B9FED' : '#f5f5f5',
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Icon 
//                   name={iconName} 
//                   size={24} 
//                   color={focused ? '#fff' : '#999'} 
//                 />
//               </View>
//             );
//           },
//           tabBarActiveTintColor: '#5B9FED',
//           tabBarInactiveTintColor: '#999',
//           tabBarLabelStyle: {
//             fontSize: 10,
//             fontWeight: focused => focused ? '600' : '400',
//           },
//           tabBarStyle: {
//             paddingVertical: 12,
//             height: 80,
//             borderTopWidth: 1,
//             borderTopColor: '#f0f0f0',
//             backgroundColor: '#fff',
//           },
//         })}
//       >
//         <Tab.Screen name="Home" component={HomePage} />
//         <Tab.Screen name="Profile" component={ProfilePage} />
//         <Tab.Screen name="Settings" component={SettingsPage} />
//         <Tab.Screen name="Community" component={CommunityPage} />
//       </Tab.Navigator>
//     </NavigationContainer>
//   );
// };

// export default App;

// navigation/AuthStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import GetStartedScreen from '../screens/Auth/GetStartedScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import SignupScreen from '../screens/Auth/SignupScreen';

const Stack = createStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="GetStarted" component={GetStartedScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}
