// import { View, Text } from 'react-native';
// import React from 'react';
// import Login from './Screens/Login';
// import Dashbord from './Screens/Dashbord';

// import DetailScreen from './Screens/DetailScreen'
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { MenuProvider } from 'react-native-popup-menu';  


// const Stack = createNativeStackNavigator();

// const App = () => {
//   return (

//     <NavigationContainer>
//       <Stack.Navigator>


//   <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
// <Stack.Screen name="Dashbord" component={Dashbord}  />


// <Stack.Screen name="DetailScreen" component={DetailScreen} />

  
//       </Stack.Navigator>

//     </NavigationContainer>
  
   
//   );
// };

// export default App;




import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import Login from './Screens/Login';
import Dashbord from './Screens/Dashbord';
import DetailScreen from './Screens/DetailScreen';
import { MenuProvider } from 'react-native-popup-menu';   // 👈 add kiya

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <MenuProvider>   {/* 👈 Wrap kiya dropdown ke liye */}
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
          <Stack.Screen name="Dashbord" component={Dashbord} />
          <Stack.Screen name="DetailScreen" component={DetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </MenuProvider>
  );
};

export default App;
