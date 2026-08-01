import { StyleSheet, View, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Compass, Megaphone, Bell, User } from 'lucide-react-native';

import HomeScreen from '../Home/HomeScreen';
import CanvasScreen from '../CanvasGallery/Canvas';
import AddPostScreen from '../Announcements/Announcements';
import NotificationsScreen from '../Notifications/Notifications';
import ProfileScreen from '../Profile/UserProfile';

const Tab = createBottomTabNavigator();

export default function AppNavigator({ userAvatar = null }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#000000',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: ({ color, size }) => <Home size={size} color={color} /> }}
      />
      <Tab.Screen
        name="Canvas"
        component={CanvasScreen}
        options={{ tabBarIcon: ({ color, size }) => <Compass size={size} color={color} /> }}
      />
      <Tab.Screen
        name="Announcements"
        component={AddPostScreen}
        options={{ tabBarIcon: ({ color, size }) => <Megaphone size={size} color={color} /> }}
      />
      <Tab.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ tabBarIcon: ({ color, size }) => <Bell size={size} color={color} /> }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={[
              styles.avatarContainer,
              focused && styles.activeAvatarContainer,
              userAvatar && styles.imageContainerBorder
            ]}>
              {userAvatar ? (
                // Renders original user image if available
                <Image source={{ uri: userAvatar }} style={styles.profileImage} />
              ) : (
                // Clean grey placeholder fallback layout
                <User size={24} color={focused ? '#000000' : '#8E8E93'} fill={focused ? '#000000' : 'transparent'} />
              )}
            </View>
          )
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
    height: 70,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  avatarContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EFEFEF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  activeAvatarContainer: {
    borderColor: '#000000',
    backgroundColor: '#E8E8E8',
  },
  imageContainerBorder: {
    backgroundColor: 'transparent',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
  },
});