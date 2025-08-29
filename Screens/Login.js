import { View, Text, StyleSheet, TextInput } from 'react-native';
import React from 'react';

const Login = () => {
  return (
    <View style={styles.container}>
      <Text>Login</Text>
    <TextInput
  style={styles.input}
  placeholder='Enter the Email'
  placeholderTextColor='rgba(230, 223, 223, 1)'
/>
  
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    backgroundColor:'  #ffffff ',
    borderRadius: 8,
    borderWidth:1,
      borderColor: '#dbdbdb',
    height: 40,
    width: '80%',
    paddingHorizontal: 10,
    color: '#262626',
  },
});

export default Login;
