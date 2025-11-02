import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);

// import { AppRegistry } from 'react-native';
// import App from './App'; // This points to your main application component
// import { name as appName } from './app.json';
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// // This is the new wrapper component
// const Root = () => (
//   // The SafeAreaProvider must wrap the very top level of your app
//   <SafeAreaProvider>
//     <App />
//   </SafeAreaProvider>
// );

// AppRegistry.registerComponent(appName, () => Root);