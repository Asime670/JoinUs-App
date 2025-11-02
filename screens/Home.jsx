
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList, StatusBar, SafeAreaView } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function Home() {
  const [activeTab, setActiveTab] = useState('staff');

  const staffMembers = [
    { id: 1, name: 'John Doe', position: 'Manager', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
    { id: 2, name: 'Sarah Smith', position: 'Developer', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { id: 3, name: 'Mike Johnson', position: 'Designer', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' },
    { id: 4, name: 'Emily Brown', position: 'Marketing', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
  ];

  const interns = [
    { id: 1, name: 'Alex Wilson', position: 'Intern - Dev', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { id: 2, name: 'Lisa Chen', position: 'Intern - Design', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa' },
    { id: 3, name: 'Tom Davis', position: 'Intern - Marketing', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom' },
  ];

  const members = activeTab === 'staff' ? staffMembers : interns;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>JoinMe</Text>
          <View style={styles.iconContainer}>
            <TouchableOpacity style={styles.iconButton}>
              <Feather name="search" size={20} color="#666" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Feather name="bell" size={20} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            onPress={() => setActiveTab('staff')}
            style={[
              styles.tabButton,
              activeTab === 'staff' && styles.activeTab
            ]}
          >
            <Text style={[
              styles.tabText,
              activeTab === 'staff' && styles.activeTabText
            ]}>Staff</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => setActiveTab('interns')}
            style={[
              styles.tabButton,
              activeTab === 'interns' && styles.activeTab
            ]}
          >
            <Text style={[
              styles.tabText,
              activeTab === 'interns' && styles.activeTabText
            ]}>Interns</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Members List */}
      <FlatList
        data={members}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.membersList}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.memberCard}>
            <View style={styles.memberImageContainer}>
              <Image
                source={{ uri: item.image }}
                style={styles.memberImage}
              />
            </View>
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>{item.name}</Text>
              <Text style={styles.memberPosition}>{item.position}</Text>
              <TouchableOpacity style={styles.connectButton}>
                <Text style={styles.connectButtonText}>Connect</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <View style={styles.bottomNavContent}>
          <TouchableOpacity style={styles.navButton}>
            <View style={[styles.navIconContainer, styles.activeNavIcon]}>
              <Feather name="home" size={22} color="#fff" />
            </View>
            <Text style={styles.activeNavText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navButton}>
            <View style={styles.navIconContainer}>
              <Feather name="user" size={22} color="#666" />
            </View>
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navButton}>
            <View style={styles.navIconContainer}>
              <Feather name="settings" size={22} color="#666" />
            </View>
            <Text style={styles.navText}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navButton}>
            <View style={styles.navIconContainer}>
              <Feather name="users" size={22} color="#666" />
            </View>
            <Text style={styles.navText}>Community</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  icon: {
    width: 24,
    height: 24,
    tintColor: '#666',
    resizeMode: 'contain'
  },
  activeIcon: {
    tintColor: '#fff',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  iconContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginLeft: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tabButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 16,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#3b82f6',
  },
  tabText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#3b82f6',
  },
  membersList: {
    padding: 16,
  },
  memberCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    margin: 8,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2.22,
    elevation: 3,
  },
  memberImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: '#60a5fa',
    overflow: 'hidden',
    marginBottom: 12,
    alignSelf: 'center',
  },
  memberImage: {
    width: '100%',
    height: '100%',
  },
  memberInfo: {
    alignItems: 'center',
  },
  memberName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
  },
  memberPosition: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
    textAlign: 'center',
  },
  connectButton: {
    marginTop: 8,
  },
  connectButtonText: {
    color: '#3b82f6',
    fontSize: 14,
    fontWeight: '500',
  },
  bottomNav: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  bottomNavContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navButton: {
    alignItems: 'center',
  },
  navIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  activeNavIcon: {
    backgroundColor: '#3b82f6',
  },
  navText: {
    fontSize: 12,
    color: '#6b7280',
  },
  activeNavText: {
    fontSize: 12,
    color: '#3b82f6',
    fontWeight: '500',
  },
});