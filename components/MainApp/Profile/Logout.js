import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { CommonActions } from '@react-navigation/native';
import { clearTokens } from '../../../api/tokenStorage';

export default function Logout({ navigation }) {
  const handleLogout = async () => {
    await clearTokens();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      })
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#323499" />

      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <ChevronLeft size={24} color="#323499" strokeWidth={3} />
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>
        <Image
          source={require('../../../assets/logoutIcon.png')}
          style={styles.illustration}
          resizeMode="contain"
        />

        <Text style={styles.headline}>Want to Logout?</Text>
        <Text style={styles.description}>
          Are you sure you want to log out of your account? You will need to enter your credentials again to log back in.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.9}
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#323499',
  },
  headerRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingTop: 16,
    height: 60,
    alignItems: 'center',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    marginBottom: 50
  },
  illustration: {
    width: 350,
    height: 350,
    marginBottom: 10,
  },
  headline: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 5,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#E0E1FF',
    textAlign: 'center',
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 36,
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  logoutButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#323499',
  },
});