import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';

export default function App({ navigation }) {

  const handleGetStarted = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'SignUp' }],
    });
  };

  const handleLogin = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <SafeAreaView style={styles.container}>
        {/* Single Center Avatar Section */}
        <View style={styles.avatarContainer}>
          {/* TODO: replace with real Canvas.png */}
          <Image
            source={require('../../assets/noCanvas.png')}
            style={styles.avatar}
          />
        </View>

        {/* English Content tailored to Art Society of KNUST */}
        <View style={styles.contentContainer}>
          <Text style={styles.brandName}>art society of knust</Text>
          <Text style={styles.title}>Express your Creativity</Text>
          <Text style={styles.subtitle}>
            Discover campus galleries, share your masterpieces, and connect with fellow creators at KNUST.
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleGetStarted}>
            <Text style={styles.primaryButtonText}>Get Registered</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleLogin}>
            <Text style={styles.secondaryButtonText}>Login to Account</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Note */}
        <Text style={styles.footerText}>
          Secure student community.{"\n"}
          We protect your artwork and creative data privacy.
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
    height: 250,
  },
  avatar: {
    width: 320,
    height: 300,
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 40,
    marginVertical: 20,
  },
  brandName: {
    fontSize: 14,
    color: '#A0A0A0',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 10,
    textAlign: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000000',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#808080',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 25,
    gap: 12,
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#323499',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEFEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.009,
    shadowRadius: 2,
    elevation: 2,
  },
  secondaryButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
  footerText: {
    fontSize: 11,
    color: '#B0B0B0',
    textAlign: 'center',
    lineHeight: 16,
    paddingHorizontal: 40,
    marginBottom: 10,
  },
});