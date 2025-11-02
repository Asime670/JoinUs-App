import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';


const SettingsPage = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const settingsGroups = [
    {
      title: 'Account',
      items: [
        { Ionicons: 'person-outline', label: 'Edit Profile', hasArrow: true, onPress: () => navigation.navigate('Profile') },
        { Ionicons: 'lock-closed-outline', label: 'Change Password', hasArrow: true, onPress: () => console.log('Change Password') },
        { Ionicons: 'shield-outline', label: 'Privacy Settings', hasArrow: true, onPress: () => console.log('Privacy Settings') },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { 
          Ionicons: 'notifications-outline', 
          label: 'Notifications', 
          hasToggle: true,
          value: notifications,
          onToggle: setNotifications
        },
        { 
          Ionicons: 'moon-outline', 
          label: 'Dark Mode', 
          hasToggle: true,
          value: darkMode,
          onToggle: setDarkMode
        },
        { Ionicons: 'globe-outline', label: 'Language', hasArrow: true, rightText: 'English', onPress: () => console.log('Language') },
      ]
    },
    {
      title: 'Support',
      items: [
        { Ionicons: 'help-circle-outline', label: 'Help Center', hasArrow: true, onPress: () => console.log('Help Center') },
        { Ionicons: 'document-text-outline', label: 'Terms & Conditions', hasArrow: true, onPress: () => console.log('Terms') },
        { Ionicons: 'shield-checkmark-outline', label: 'Privacy Policy', hasArrow: true, onPress: () => console.log('Privacy Policy') },
      ]
    }
  ];

  const renderSettingItem = (item, index, isLast) => (
    <View key={index}>
      <TouchableOpacity 
        style={styles.settingItem}
        disabled={item.hasToggle}
        onPress={item.onPress}
        activeOpacity={0.7}
      >
        <View style={styles.settingLeft}>
          <View style={styles.iconContainer}>
            <Ionicons name={item.Ionicons} size={20} color="#5B9FED" />
          </View>
          <Text style={styles.settingLabel}>{item.label}</Text>
        </View>

        {item.hasToggle ? (
          <Switch
            trackColor={{ false: '#e0e0e0', true: '#5B9FED' }}
            thumbColor="#fff"
            ios_backgroundColor="#e0e0e0"
            onValueChange={item.onToggle}
            value={item.value}
          />
        ) : (
          <View style={styles.settingRight}>
            {item.rightText && (
              <Text style={styles.rightText}>{item.rightText}</Text>
            )}
            {item.hasArrow && (
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            )}
          </View>
        )}
      </TouchableOpacity>
      {!isLast && <View style={styles.divider} />}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <TouchableOpacity 
            style={styles.profileCard}
            onPress={() => navigation.navigate('Profile')}
            activeOpacity={0.7}
          >
            <View style={styles.profileImageContainer}>
              <Image
                source={{ uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User' }}
                style={styles.profileImage}
              />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Asime Domitila</Text>
              <Text style={styles.profileEmail}>asime.domitila.com</Text>
              <Text style={styles.viewProfileButton}>View Profile</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#ccc" />
          </TouchableOpacity>
        </View>

        {/* Settings Groups */}
        {settingsGroups.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>{group.title.toUpperCase()}</Text>
            <View style={styles.settingsCard}>
              {group.items.map((item, itemIndex) =>
                renderSettingItem(item, itemIndex, itemIndex === group.items.length - 1)
              )}
            </View>
          </View>
        ))}

       

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={() => console.log('Logout pressed')}
            activeOpacity={0.7}
          >
            <Ionicons name="log-out-outline" size={20} color="#EF4444" />
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  profileSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  profileImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: '#5B9FED',
    overflow: 'hidden',
    marginRight: 16,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
  },
  viewProfileButton: {
    fontSize: 14,
    color: '#5B9FED',
    fontWeight: '600',
  },
  settingsGroup: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  settingsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rightText: {
    fontSize: 14,
    color: '#999',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginLeft: 68,
  },
  appInfoSection: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  appInfoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  appInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  appInfoLabel: {
    fontSize: 16,
    color: '#666',
  },
  appInfoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  logoutSection: {
    paddingHorizontal: 20,
  },
  logoutButton: {
    backgroundColor: '#FEE2E2',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 16,
  },
  logoutText: {
    fontSize: 16,
    color: '#EF4444',
    fontWeight: '600',
  },
});

export default SettingsPage;