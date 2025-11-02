import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function GetStartedScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <Image source={require('../assets/images/kit.png')} style={styles.headerImage} />
      </View>

      <Text style={styles.title}>Welcome to</Text>
      <Text style={[styles.title, styles.appName]}>JoinUS</Text>
      <Text style={styles.subtitle}>Join the club and manage efficiently</Text>

      <TouchableOpacity style={styles.googleButton} onPress={() => navigation.navigate('Login')}>
        <Feather name="mail" size={20} color="#000" style={styles.icon} />
        <Text style={styles.googleText}>Login With Gmail</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.appleButton} onPress={() => navigation.navigate('Login')}>
        <Feather name="smartphone" size={20} color="#fff" style={styles.icon} />
        <Text style={styles.appleText}>Login With Apple</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Not a member? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  headerImage: {
    width: 220,
    height: 220,
    marginBottom: 20,
    borderRadius: 44,
  },
  headerWrapper: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderRadius: 44,
    overflow: 'hidden',
  },
 
  title: {
    fontSize: 24,
    color: '#000',
    textAlign: 'center',
    fontWeight: '400',
    marginBottom: 2,
  },
  appName: {
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
    marginBottom: 18,
    textAlign: 'center',
  },

  icon: {
    marginRight: 10,
    width: 20,
    height: 20,
  },
  googleButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#0A66FF',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 60,
    marginBottom: 20,
    marginTop: 20,
    width: 300,
    height: 64,
    gap: 10,
  },
  googleText: {
    color: '#000',
    fontWeight: '500',
    fontSize: 15,
  },
  appleButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0A66FF',
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 60,
    marginBottom: 20,
    width:300,
    height:64,
    gap:10,
   
  },
  appleText: {
    color: '#fff',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    marginTop: 40,
    marginBottom: 55,
  },
  footerText: {
    color: '#666',
  },
  signUpText: {
    color: '#0A66FF',
    fontWeight: '500',
  },
});

