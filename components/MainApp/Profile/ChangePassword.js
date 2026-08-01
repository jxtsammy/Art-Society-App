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
  Alert,
} from 'react-native';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChangePasswordScreen({ navigation }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password visibility toggles
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Real-time validation criteria
  const hasMinLength = newPassword.length >= 6;
  const hasLetter = /[a-zA-Z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSymbol = /[^a-zA-Z0-9]/.test(newPassword);

  const isPasswordValid = hasMinLength && hasLetter && hasNumber && hasSymbol;
  const passwordsMatch =
    newPassword === confirmPassword && confirmPassword !== '';

  const handleDone = () => {
    if (!currentPassword) {
      Alert.alert('Error', 'Please enter your current password.');
      return;
    }
    if (!isPasswordValid) {
      Alert.alert(
        'Error',
        'New password does not meet all security requirements.'
      );
      return;
    }
    if (!passwordsMatch) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    // Success Action
    Alert.alert('Success', 'Password changed successfully!', [
      { text: 'OK', onPress: () => navigation.navigate('PasswordSuccessMessage') },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          {/* Header Progress and Back Button */}
          <View style={styles.headerContainer}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}>
              <ChevronLeft size={24} color="#ffffff" />
            </TouchableOpacity>
            <View style={styles.headerPlaceholder} />
          </View>

          {/* Title */}
          <Text style={styles.titleText}>Change your password</Text>

          {/* Input 1: Current Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Current password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.textInput}
                value={currentPassword}
                onChangeText={setCurrentPassword}
                secureTextEntry={!showCurrent}
                placeholder="Enter current password"
                placeholderTextColor="#A1A1A1"
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowCurrent(!showCurrent)}
                style={styles.eyeButton}>
                {showCurrent ? (
                  <EyeOff size={20} color="#8E8E93" />
                ) : (
                  <Eye size={20} color="#8E8E93" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Input 2: New Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Choose a new password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.textInput}
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry={!showNew}
                placeholder="Enter new password"
                placeholderTextColor="#A1A1A1"
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowNew(!showNew)}
                style={styles.eyeButton}>
                {showNew ? (
                  <EyeOff size={20} color="#8E8E93" />
                ) : (
                  <Eye size={20} color="#8E8E93" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Real-time Requirement Hints */}
          <View style={styles.hintContainer}>
            <Text style={styles.hintText}>
              At least{' '}
              <Text style={hasMinLength ? styles.validText : styles.boldText}>
                6 characters
              </Text>
              , containing a{' '}
              <Text style={hasLetter ? styles.validText : styles.boldText}>
                letter
              </Text>
              , a{' '}
              <Text style={hasNumber ? styles.validText : styles.boldText}>
                number
              </Text>
              , and a{' '}
              <Text style={hasSymbol ? styles.validText : styles.boldText}>
                special symbol
              </Text>
              .
            </Text>
          </View>

          {/* Input 3: Confirm Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Confirm password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.textInput}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirm}
                placeholder="Re-type new password"
                placeholderTextColor="#A1A1A1"
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowConfirm(!showConfirm)}
                style={styles.eyeButton}>
                {showConfirm ? (
                  <EyeOff size={20} color="#8E8E93" />
                ) : (
                  <Eye size={20} color="#8E8E93" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {confirmPassword.length > 0 && (
            <Text
              style={[
                styles.matchStatusText,
                passwordsMatch ? styles.matchSuccess : styles.matchFail,
              ]}>
              {passwordsMatch
                ? '✓ Passwords match'
                : '✗ Passwords do not match'}
            </Text>
          )}
        </ScrollView>

        {/* Bottom Done Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.doneButton,
              (!isPasswordValid || !passwordsMatch || !currentPassword) &&
                styles.doneButtonDisabled,
            ]}
            onPress={handleDone}
            activeOpacity={0.8}
            disabled={!isPasswordValid || !passwordsMatch || !currentPassword}>
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 36,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#323499',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerPlaceholder: {
    width: 44,
  },
  titleText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1C1C1E',
    marginBottom: 28,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-condensed',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: '#444',
    fontWeight: '500',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    backgroundColor: '#FCFCFC',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#1C1C1E',
  },
  eyeButton: {
    padding: 6,
  },
  hintContainer: {
    marginBottom: 20,
    paddingHorizontal: 2,
  },
  hintText: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 18,
  },
  boldText: {
    fontWeight: '700',
    color: '#1F2937',
  },
  validText: {
    fontWeight: '700',
    color: '#059669', // Highlighted green for met criteria
  },
  matchStatusText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: -8,
    marginBottom: 16,
    paddingLeft: 4,
  },
  matchSuccess: {
    color: '#059669',
  },
  matchFail: {
    color: '#EF4444',
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 20 : 28,
    backgroundColor: '#FFFFFF',
  },
  doneButton: {
    backgroundColor: '#323499',
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneButtonDisabled: {
    opacity: 0.5,
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
