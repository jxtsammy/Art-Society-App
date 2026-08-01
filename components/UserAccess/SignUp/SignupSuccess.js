import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Image,
  ActivityIndicator
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function AccountSuccessScreen({ navigation }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleProceed = () => {
    setIsLoading(true);

    // Simulate small transition delay
    setTimeout(() => {
      setIsLoading(false);

      // Clear sign-up history stack and route straight to Home or Dashboard layout
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }, 1500);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView style={styles.safeArea}>

        <View style={styles.container}>

          {/* Spacer to perfectly center the content block vertically */}
          <View style={styles.emptySpacer} />
          <View style={styles.centerContent}>
            {/* Local Image Asset Replacing Sparkle Vectors */}
            <View style={styles.imageContainer}>
              <Image
                source={require('../../../assets/Badge.png')}
                style={styles.successImage}
                resizeMode="contain"
              />
            </View>

            {/* Success Microcopy */}
            <View style={styles.textContainer}>
              <Text style={styles.title}>Welcome to the Community</Text>
              <Text style={styles.subtitle}>
                Your account has been created successfully. Login to your account to explore the app.
              </Text>
            </View>
          </View>

          {/* Action Trigger Button Anchor-Pinned to the Bottom */}
          <TouchableOpacity
            style={styles.bottomButton}
            onPress={handleProceed}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text style={styles.bottomButtonText}>Proceed to Sign-In</Text>
            )}
          </TouchableOpacity>

        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  emptySpacer: {
    flex: 0.4,
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  successImage: {
    width: 250,
    height: 350,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  bottomButton: {
    backgroundColor: '#323499',
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 'auto',
  },
  bottomButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});