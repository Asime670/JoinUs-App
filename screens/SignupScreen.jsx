import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function SignupScreen({ navigation }) {
  return (
    <View style={styles.container}>
     <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backIcon}>
        <Ionicons name="chevron-back" size={26} color="#0A0A5C" />
      </TouchableOpacity>

      <Text style={styles.title}>Let's sign up.</Text>

      <View style={styles.WelcomeContainer}>
      <Text style={styles.subtitle}>Welcome  </Text>
      <Text style={styles.appname}>to JoinUs!</Text>
   
       </View>
      <TextInput style={styles.input} placeholder="What's your name?" />
      <TextInput style={styles.input} placeholder="Your number phone" keyboardType="phone-pad" />
      <TextInput style={styles.input} placeholder="Username" />
      <TextInput style={styles.input} placeholder="Your email" keyboardType="email-address" />
       <TextInput style={styles.input} placeholder="Password" secureTextEntry />
      <TextInput style={styles.input} placeholder="Re-Password" secureTextEntry /> 
      

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.loginText}>
          Have an account? <Text style={styles.link}>Log in</Text>
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nextButton}>
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 25,
    justifyContent: 'center',
  },
   backIcon: {
    position: 'absolute',
    top: 60,
    left: 25,
  },

  title: {
    fontSize: 34,
    fontWeight: '500',
    color: '#000',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 34,
    color: '#666',
    // marginBottom: 25,
  },
  appname: {
    fontSize: 34,
    fontWeight:600,
  },

  input: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 16,
    Left:24,
    paddingLeft: 24,
    font: 2,
    height: 64,
    width:327,
    border:1,
    marginBottom:10,

  },
  nextButton: {
    backgroundColor: '#0A66FF',
    borderRadius: 16,
    height: 64,
    width: 327,
    marginTop: 20,
    top: 20,
    justifyContent: 'center',
    paddingVertical: 15,
    gap:10,
  },
  nextText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  loginText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 13,
    top: 30,

  },
  link: {
    color: '#0A66FF',
    fontWeight: '600',
  },
});
