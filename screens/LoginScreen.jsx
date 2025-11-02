import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function LoginScreen({ navigation }) {
  return (
   
    <View style={styles.container}>
        <StatusBar style="auto" />
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backIcon}>
        <Ionicons name="chevron-back" size={26} color="#0A0A5C" />
      </TouchableOpacity>
      <Text style={styles.title}>Let's sign you in.</Text>
      <Text style={styles.subtitle}>Welcome back. </Text>
      <Text style={styles.description}>You've been missen!</Text>

      <TextInput style={styles.input} placeholder="Phone, email, or username" />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry />

      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.registerText}>
          Don't have an account? <Text style={styles.link}>Register</Text>
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginButton}>
        <Text style={styles.loginText}>Log in</Text>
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
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 26,
    color: '#666',
    fontWeight: '500',
  },
  description: {
   fontSize: 26,
   fontWeight: '400',
  },
  input: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    padding: 15,
    marginTop: 30,
  },
  registerText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 150,
  },
  link: {
    color: '#0A66FF',
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#0A66FF',
    borderRadius: 16,
    paddingVertical: 15,
    marginTop: 20,
    width:327,
    height:64,
    gap:10,

  },
  loginText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
});
