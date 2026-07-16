import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  Image,
  StatusBar
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function StartUpScreen({ navigation }) {

  useEffect(() => {
    // Timer set for 5000 milliseconds (5 seconds)
    const timer = setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Onboarding' }],
      });
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaProvider>
      {/* Clean seamless white status bar background */}
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView style={styles.safeArea}>

        <View style={styles.container}>
          {/* College Logo Asset Center-Aligned */}
          <Image
            source={require('../../assets/CollegeLogo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Clean minimalist high-contrast background
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logo: {
    width: 250,
    height: 250,
  },
});