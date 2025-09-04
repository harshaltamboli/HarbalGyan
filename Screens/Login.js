import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';


const Login = ({navigation}) => {

  
const [email,setEmail]= useState('');
const [password,setPassword] = useState('');

  const handellogic =() =>{

    if(!email.trim()){
      Alert.alert("Enter The Email ");
      return;
    }

     if (!/\S+@\S+\.\S+/.test(email)) {
      Alert.alert("Validation Error", "Please enter a valid Email address.");
      return;
    }
   
    if(!password.trim()){
      Alert.alert("Enter the Password !");
      return;
    }

    if(password.length<6){
      Alert.alert("Atlist Enter The 6 carecter  ")
      return ;
    }
Alert.alert(
  "Login Successfully !!",
  "Welcome to Dashboard",
  [
    {
      text: "OK",
      onPress: () => {
        setTimeout(() => {
          navigation.navigate("Dashbord");
        }, 200); // thoda delay
      }
    }
  ]
);


  }
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Login</Text>
    <TextInput
  style={styles.input}
  placeholder='Enter the Email'
  placeholderTextColor='rgba(0, 0, 0, 1)'
  value={email}
  onChangeText={(text)=> setEmail(text)}
  keyboardType='email-address'
  autoCapitalize='none'
/>
<TextInput 
style={styles.input}
placeholder='Enter The Password'
placeholderTextColor='rgba(0, 0, 0, 1)'
value={password}
onChangeText={(text) => setPassword(text)}
secureTextEntry 
/>

<TouchableOpacity style={styles.button} onPress={handellogic} >
  <Text style={styles.buttontext}>Submit </Text>
</TouchableOpacity>
  
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'#f8f8f8ff'
  },
input: {
  backgroundColor:'#ffffff',
  borderRadius: 8,
  borderWidth:1,
  borderColor: '#000',
  height: 50,
  width: '80%',
  color: '#262626',
  paddingHorizontal: 15,
  margin: 8,
  fontSize:16 // ✅ text visible & clean
},

  heading :{
    marginBottom:50,
    fontSize:30,
    fontWeight:'bold',
    alignItems:'center',
    justifyContent:'center',
  },
  button:{
    backgroundColor:'#007bff',
    paddingVertical:14,
    paddingHorizontal:30,
    elevation:3,
    shadowColor:'#000',
    borderRadius:12,
    shadowOffset:{width:0,height:2},
    shadowOpacity:0.25,
    shadowRadius:3.5,
marginTop:50,

  },
  buttontext:{
    
    fontSize:17,
    fontWeight:'bold',
    color:'#fff'
  }
});

export default Login;
