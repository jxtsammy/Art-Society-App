import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  Alert
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Sparkles, Eye, EyeOff } from 'lucide-react-native';

export default function ResetPasswordScreen({ navigation }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Visibility entry states
  const [secureNewPassword, setSecureNewPassword] = useState(true);
  const [secureConfirmPassword, setSecureConfirmPassword] = useState(true);

  const [isLoading, setIsLoading] = useState(false);

  const handleBack = () => {
    navigation.goBack();
  };

  const validatePassword = (pass) => {
    const hasLetters = /[a-zA-Z]/.test(pass);
    const hasNumbers = /[0-9]/.test(pass);
    return pass.length >= 6 && hasLetters && hasNumbers;
  };

  const handleResetPassword = () => {
  if (!newPassword || !confirmPassword) {
    Alert.alert('Error', 'Please complete both fields.');
    return;
  }

  if (!validatePassword(newPassword)) {
    Alert.alert('Weak Password', 'Your new password must be at least 6 characters long and contain both letters and numbers.');
    return;
  }

  if (newPassword !== confirmPassword) {
    Alert.alert('Mismatch', 'Passwords do not match. Please verify your entries.');
    return;
  }

  setIsLoading(true);

  setTimeout(() => {
    setIsLoading(false);
    navigation.navigate('ResetSuccess');
  }, 2000);
};

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView style={styles.safeArea}>

        {/* Navigation Bar Header */}
        <View style={styles.navBar}>
          <View style={styles.starAccent}>
            <Sparkles size={28} color="#000000" fill="#000000" />
          </View>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.mainContent}>

              {/* Header Titles */}
              <View style={styles.headerContainer}>
                <Text style={styles.title}>Reset password</Text>
                <Text style={styles.subtitle}>Please type something you'll remember</Text>
              </View>

              {/* Form Section */}
              <View style={styles.formContainer}>

                {/* New Password Field */}
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>New password</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.textInput}
                      placeholder="New Password"
                      placeholderTextColor="#A0A0A0"
                      secureTextEntry={secureNewPassword}
                      autoCapitalize="none"
                      value={newPassword}
                      onChangeText={setNewPassword}
                    />
                    <TouchableOpacity
                      style={styles.iconContainer}
                      onPress={() => setSecureNewPassword(!secureNewPassword)}
                    >
                      {secureNewPassword ? <EyeOff size={20} color="#707070" /> : <Eye size={20} color="#707070" />}
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.hintText}>Must be at least 6 characters with letters and numbers.</Text>
                </View>

                {/* Confirm New Password Field */}
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Confirm new password</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Repeat password"
                      placeholderTextColor="#A0A0A0"
                      secureTextEntry={secureConfirmPassword}
                      autoCapitalize="none"
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                    />
                    <TouchableOpacity
                      style={styles.iconContainer}
                      onPress={() => setSecureConfirmPassword(!secureConfirmPassword)}
                    >
                      {secureConfirmPassword ? <EyeOff size={20} color="#707070" /> : <Eye size={20} color="#707070" />}
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Reset Password Button */}
                <TouchableOpacity
                  style={styles.resetButton}
                  onPress={handleResetPassword}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Text style={styles.resetButtonText}>Reset password</Text>
                  )}
                </TouchableOpacity>
              </View>

            </View>

            {/* Bottom Footer Area */}
            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Remember Account Password? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLinkText}>Log in</Text>
              </TouchableOpacity>
            </View>

          </ScrollView>
        </KeyboardAvoidingView>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  navBar: {
    height: 56,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 8,
  },
  starAccent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingBottom: 24,
  },
  mainContent: {
    width: '100%',
  },
  headerContainer: {
    marginTop: 40,
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  formContainer: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
  },
  textInput: {
    flex: 1,
    height: 56,
    fontSize: 16,
    color: '#111111',
  },
  iconContainer: {
    paddingLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hintText: {
    fontSize: 12,
    color: '#707070',
    marginTop: 6,
    paddingHorizontal: 4,
  },
  resetButton: {
    backgroundColor: '#323499',
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  footerText: {
    fontSize: 14,
    color: '#666666',
  },
  loginLinkText: {
    fontSize: 14,
    color: '#323499',
    fontWeight: 'bold',
  },
});