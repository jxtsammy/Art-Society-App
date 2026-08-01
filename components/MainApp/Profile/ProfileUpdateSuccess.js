import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileUpdatedMessage({ navigation }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleProceed = () => {
    if (isLoading) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate('Settings');
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#323499" />

      <View style={styles.contentContainer}>
        <Image
          source={require('../../../assets/profileUpdatedIcon.png')}
          style={styles.illustration}
          resizeMode="contain"
        />

        <Text style={styles.headline}>You're all set!</Text>
        <Text style={styles.description}>
          Your profile details have been successfully updated.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.proceedButton, isLoading && styles.disabledButton]}
          onPress={handleProceed}
          activeOpacity={0.9}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#323499" />
          ) : (
            <Text style={styles.proceedButtonText}>Continue</Text>
          )}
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
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  illustration: {
    width: 300,
    height: 260,
    marginBottom: 40,
  },
  headline: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#E0E1FF',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 36,
  },
  proceedButton: {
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
  disabledButton: {
    opacity: 0.9,
  },
  proceedButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#323499',
  },
});