import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
// Use Expo's linear gradient (preferred in Expo projects)
import { LinearGradient } from 'expo-linear-gradient';


const ProfilePage = () => {
  const connections = [
    { id: 1, name: 'Fonyuy Gita', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
    { id: 2, name: 'Miss Dora Fien', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { id: 3, name: 'Mr Nchamji Faithful', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' },
    { id: 4, name: 'Fonyuy Pounds', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
    { id: 5, name: 'Ngam Sabestien', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { id: 6, name: 'Lisa ogeh', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Gradient */}
        <LinearGradient
          colors={['#5B9FED', '#6BA9F5']}
          style={styles.headerGradient}
        >
          <View style={styles.headerNav}>
            <TouchableOpacity>
              <Ionicons name="chevron-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Profile</Text>
            <TouchableOpacity>
              <Ionicons name="ellipsis-vertical" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          {/* Profile Image */}
          <View style={styles.profileImageContainer}>
            <View style={styles.profileImageWrapper}>
              <Image
                source={{ uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User' }}
                style={styles.profileImage}
              />
            </View>
          </View>

          {/* Profile Info */}
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Asime Domitila</Text>
            <Text style={styles.profilePosition}>Frontend Developer</Text>

            {/* Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>124</Text>
                <Text style={styles.statLabel}>Connections</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>45</Text>
                <Text style={styles.statLabel}>Projects</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Share Profile</Text>
            </TouchableOpacity>

            {/* Contact Info */}
            <View style={styles.contactSection}>
              <View style={styles.contactItem}>
                <View style={styles.contactIcon}>
                  <Ionicons name="briefcase-outline" size={20} color="#5B9FED" />
                </View>
                <Text style={styles.contactText}> Computer Engineering Department</Text>
              </View>

              <View style={styles.contactItem}>
                <View style={styles.contactIcon}>
                  <Ionicons name="mail-outline" size={20} color="#5B9FED" />
                </View>
                <Text style={styles.contactText}>asimedomitila.com</Text>
              </View>

              <View style={styles.contactItem}>
                <View style={styles.contactIcon}>
                  <Ionicons name="call-outline" size={20} color="#5B9FED" />
                </View>
                <Text style={styles.contactText}>(+237) 671-156-109</Text>
              </View>

              <View style={styles.contactItem}>
                <View style={styles.contactIcon}>
                  <Ionicons name="location-outline" size={20} color="#5B9FED" />
                </View>
                <Text style={styles.contactText}>Bamenda, Cameroon</Text>
              </View>
            </View>

            {/* Connections Section */}
            <View style={styles.connectionsSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Connections</Text>
                <TouchableOpacity>
                  <Text style={styles.seeAllButton}>See All</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.connectionsGrid}>
                {connections.map((connection) => (
                  <View key={connection.id} style={styles.connectionItem}>
                    <View style={styles.connectionImage}>
                      <Image
                        source={{ uri: connection.image }}
                        style={styles.connectionAvatar}
                      />
                    </View>
                    <Text style={styles.connectionName} numberOfLines={1}>
                      {connection.name}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.navIcon}>
            <Ionicons name="home-outline" size={24} color="#999" />
          </View>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <View style={styles.navIcon}>
            <Ionicons name="people-outline" size={24} color="#999" />
          </View>
          <Text style={styles.navText}>Community</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <View style={styles.navIcon}>
            <Ionicons name="settings-outline" size={24} color="#999" />
          </View>
          <Text style={styles.navText}>Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <View style={[styles.navIcon, styles.activeNavIcon]}>
            <Ionicons name="person" size={24} color="#fff" />
          </View>
          <Text style={[styles.navText, styles.activeNavText]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerGradient: {
    paddingTop: 48,
    paddingBottom: 96,
    paddingHorizontal: 20,
  },
  headerNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  profileCard: {
    marginTop: -64,
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 100,
  },
  profileImageContainer: {
    alignItems: 'center',
    marginTop: -64,
    marginBottom: 16,
  },
  profileImageWrapper: {
    width: 128,
    height: 128,
    borderRadius: 24,
    backgroundColor: '#5B9FED',
    borderWidth: 4,
    borderColor: '#fff',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  profileInfo: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  profilePosition: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#e0e0e0',
  },
  primaryButton: {
    backgroundColor: '#5B9FED',
    paddingVertical: 14,
    borderRadius: 24,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: '#5B9FED',
    paddingVertical: 14,
    borderRadius: 24,
    marginBottom: 24,
  },
  secondaryButtonText: {
    color: '#5B9FED',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  contactSection: {
    marginBottom: 24,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EBF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contactText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
  },
  connectionsSection: {
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  seeAllButton: {
    fontSize: 14,
    color: '#5B9FED',
    fontWeight: '600',
  },
  connectionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  connectionItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 16,
  },
  connectionImage: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: '#5B9FED',
    overflow: 'hidden',
    marginBottom: 8,
  },
  connectionAvatar: {
    width: '100%',
    height: '100%',
  },
  connectionName: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  activeNavIcon: {
    backgroundColor: '#5B9FED',
  },
  navText: {
    fontSize: 10,
    color: '#999',
  },
  activeNavText: {
    color: '#5B9FED',
    fontWeight: '600',
  },
});

export default ProfilePage;