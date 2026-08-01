import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  ScrollView,
  ImageBackground
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  User,
  Lock,
  Bell,
  Megaphone,
  Info,
  FileText,
  Trash2,
  LogOut,
  ChevronRight
} from 'lucide-react-native';

const { width } = Dimensions.get('window');
const COVER_HEIGHT = 160;
const AVATAR_SIZE = 110;

export default function SettingsScreen({ route, navigation }) {
  const {
    avatar = null,
    name = 'User Name',
    username = '@username'
  } = route.params || {};

  const handleLogout = () => {
    // e.g., authContext.logout()
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Profile Cover Image Background */}
      <ImageBackground
        source={require('../../../assets/coverImage.jpg')}
        style={styles.coverBg}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.safeAreaOverlay} edges={['top']}>
          {/* Floating Back Button */}
          <TouchableOpacity
            style={styles.floatingBackButton}
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </SafeAreaView>
      </ImageBackground>

      {/* User Profile Overview Section */}
      <View style={styles.profileOverlapContainer}>
        <View style={styles.avatarContainer}>
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.avatarImage} />
          ) : (
            <View style={styles.defaultAvatarPlaceholder}>
              <User size={55} color="#8E8E93" />
            </View>
          )}
        </View>
        <Text style={styles.nameText}>{name}</Text>
        <Text style={styles.usernameText}>{username}</Text>
      </View>

      {/* Settings Options Sections */}
      <ScrollView
        contentContainerStyle={styles.optionsScrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* SECTION 1: ACCOUNT */}
        <Text style={styles.sectionHeader}>Account</Text>

        <TouchableOpacity
          style={styles.optionRowTouch}
          onPress={() => navigation.navigate('EditProfile')}
          activeOpacity={0.7}
        >
          <View style={styles.optionLeftSection}>
            <View style={styles.iconContainer}>
              <User size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.optionTitle}>Edit profile</Text>
          </View>
          <ChevronRight size={18} color="#8E8E93" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionRowTouch}
          onPress={() => navigation.navigate('ChangePassword')}
          activeOpacity={0.7}
        >
          <View style={styles.optionLeftSection}>
            <View style={styles.iconContainer}>
              <Lock size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.optionTitle}>Change Password</Text>
          </View>
          <ChevronRight size={18} color="#8E8E93" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionRowTouch}
          onPress={() => navigation.navigate('AppNavigation', { screen: 'Notifications' })}
          activeOpacity={0.7}
        >
          <View style={styles.optionLeftSection}>
            <View style={styles.iconContainer}>
              <Bell size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.optionTitle}>Notifications</Text>
          </View>
          <ChevronRight size={18} color="#8E8E93" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionRowTouch}
          onPress={() => navigation.navigate('AppNavigation', { screen: 'Announcements' })}
          activeOpacity={0.7}
        >
          <View style={styles.optionLeftSection}>
            <View style={styles.iconContainer}>
              <Megaphone size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.optionTitle}>Announcements</Text>
          </View>
          <ChevronRight size={18} color="#8E8E93" />
        </TouchableOpacity>


        {/* SECTION 2: SUPPORT & ABOUT */}
        <Text style={styles.sectionHeader}>Support & About</Text>

        <TouchableOpacity
          style={styles.optionRowTouch}
          onPress={() => navigation.navigate('About')}
          activeOpacity={0.7}
        >
          <View style={styles.optionLeftSection}>
            <View style={styles.iconContainer}>
              <Info size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.optionTitle}>About</Text>
          </View>
          <ChevronRight size={18} color="#8E8E93" />
        </TouchableOpacity>


        {/* SECTION 3: ACTIONS */}
        <Text style={styles.sectionHeader}>Actions</Text>

        <TouchableOpacity
          style={styles.optionRowTouch}
          onPress={() => navigation.navigate('DeleteProfile')}
          activeOpacity={0.7}
        >
          <View style={styles.optionLeftSection}>
            <View style={styles.iconContainer}>
              <Trash2 size={22} color="#FF3B30" />
            </View>
            <Text style={[styles.optionTitle, styles.dangerText]}>Delete Profile</Text>
          </View>
          <ChevronRight size={18} color="#48484A" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionRowTouch}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <View style={styles.optionLeftSection}>
            <View style={styles.iconContainer}>
              <LogOut size={22} color="#FF3B30" />
            </View>
            <Text style={[styles.optionTitle, styles.dangerText]}>Account Logout</Text>
          </View>
          <ChevronRight size={18} color="#48484A" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  coverBg: {
    width: width,
    height: COVER_HEIGHT,
  },
  safeAreaOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  floatingBackButton: {
    position: 'absolute',
    top: 50,
    left: 16,
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  profileOverlapContainer: {
    alignItems: 'center',
    zIndex: 10,
    marginBottom: 2,
  },
  avatarContainer: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    marginTop: - (AVATAR_SIZE / 2),
    overflow: 'hidden',
    backgroundColor: '#1C1C1E',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  defaultAvatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2C2C2E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 4,
  },
  usernameText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  optionsScrollContainer: {
    paddingVertical: 0,
    paddingHorizontal: 25,
    paddingBottom: 40,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 24,
    marginBottom: 12,
    paddingLeft: 4,
  },
  optionRowTouch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  optionLeftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  dangerText: {
    color: '#FF3B30',
  },
});