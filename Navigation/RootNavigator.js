
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthStack from './AuthStack';
import MainTabNavigator from './MainTabNavigator';
import { ThemeProvider, AppContext } from '../theme/ThemeProvider';

const Stack = createStackNavigator();

export default function RootNavigator() {
  return (
    <ThemeProvider>
      <AppContext.Consumer>
        {({ theme }) => (
          <NavigationContainer theme={{
            dark: theme.mode === 'dark',
            colors: {
              background: theme.colors.background,
              card: theme.colors.card,
              text: theme.colors.text,
              primary: theme.colors.primary,
              border: theme.colors.surface,
              notification: theme.colors.primary,
            }
          }}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              {/* Auth screens */}
              <Stack.Screen name="Auth" component={AuthStack} />
              {/* After login */}
              <Stack.Screen name="App" component={MainTabNavigator} />
            </Stack.Navigator>
          </NavigationContainer>
        )}
      </AppContext.Consumer>
    </ThemeProvider>
  );
}
