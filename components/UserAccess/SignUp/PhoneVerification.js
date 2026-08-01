import React, { useState, useEffect, useRef } from 'react';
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
  Image,
  ActivityIndicator
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';

export default function OtpScreen({ route, navigation }) {
  // Grab the phone number passed from SignUpScreen (fallback to placeholder if undefined)
  const { phone, email } = route.params || { phone: 'phone number', email: '' };

  // OTP Input States (5 digits)
  const [otp, setOtp] = useState(['', '', '', '', '']);
  const inputRefs = [useRef(), useRef(), useRef(), useRef(), useRef()];

  // Timer States
  const [countdown, setCountdown] = useState(60);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // 60-second Countdown Timer Logic
  useEffect(() => {
    let interval = null;
    if (isTimerActive && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prevTime) => prevTime - 1);
      }, 1000);
    } else if (countdown === 0) {
      setIsTimerActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, countdown]);

  // Handle Input Changes and Auto-focusing Next Box
  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // If a digit is entered, automatically shift focus forward
    if (value && index < 4) {
      inputRefs[index + 1].current.focus();
    }
  };

  // Handle Backspace Deletions
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleResendCode = () => {
    if (countdown === 0) {
      setCountdown(60);
      setIsTimerActive(true);
      console.log('Resending verification code...');
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  // verification logic
  const handleVerify = () => {
    setIsLoading(true);

    // Simulate an API call for 2 seconds
    setTimeout(() => {
      setIsLoading(false);

      // Navigate to your main application layout and clear stack history
      navigation.reset({
        index: 0,
        routes: [{ name: 'ExtraInfo', params: { email: email } }],
      });
    }, 2000)
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView style={styles.safeArea}>

        {/* Navigation Header with Back Arrow */}
        <View style={styles.navBar}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <ArrowLeft size={24} color="#111111" />
          </TouchableOpacity>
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

              {/* Top Centered Image Asset */}
              <View style={styles.avatarContainer}>
                <Image
                  source={require('../../../assets/Lock.png')}
                  style={styles.avatar}
                />
              </View>

              {/* Header Text */}
              <View style={styles.headerContainer}>
                <Text style={styles.title}>Enter OTP Code</Text>
                <Text style={styles.subtitle}>
                  Check your SMS! We've sent a one-time verification code to{' '}
                  <Text style={styles.phoneHighlight}>{phone}</Text>. Enter the code below to verify your account.
                </Text>
              </View>

              {/* 5-Digit OTP Boxes Row */}
              <View style={styles.otpRowContainer}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={inputRefs[index]}
                    style={[
                      styles.otpInput,
                      digit ? styles.activeOtpInput : null
                    ]}
                    maxLength={1}
                    keyboardType="number-pad"
                    value={digit}
                    onChangeText={(value) => handleOtpChange(value, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    textAlign="center"
                    selectTextOnFocus
                  />
                ))}
              </View>

              <TouchableOpacity
                style={styles.verifyButton}
                onPress={handleVerify}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text style={styles.verifyButtonText}>Verify Account</Text>
                )}
              </TouchableOpacity>

              {/* Live Countdown & Conditional Resend Action */}
              <View style={styles.timerContainer}>
                {countdown > 0 ? (
                  <Text style={styles.timerText}>
                    You can resend the code in <Text style={styles.countdownHighlight}>{countdown} seconds</Text>
                  </Text>
                ) : (
                  <Text style={styles.timerText}>Didn't receive the code?</Text>
                )}

                <TouchableOpacity
                  onPress={handleResendCode}
                  disabled={countdown > 0}
                  style={styles.resendButton}
                >
                  <Text style={[
                    styles.resendButtonText,
                    countdown > 0 && styles.disabledResendText
                  ]}>
                    Resend code
                  </Text>
                </TouchableOpacity>
              </View>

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
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  mainContent: {
    width: '100%',
  },
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 24,
  },
  avatar: {
    width: 250,
    height: 250,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111111',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#707070',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  phoneHighlight: {
    fontWeight: '600',
    color: '#111111',
  },
  otpRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 8,
  },
  otpInput: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F5F5F7',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111111',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  activeOtpInput: {
    backgroundColor: '#FFFFFF',
    borderColor: '#323499',
  },
  timerContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  timerText: {
    fontSize: 15,
    color: '#707070',
    marginBottom: 8,
  },
  countdownHighlight: {
    fontWeight: '600',
    color: '#111111',
  },
  verifyButton: {
    backgroundColor: '#323499',
    height: 56,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resendButton: {
    paddingVertical: 6,
  },
  resendButtonText: {
    fontSize: 15,
    color: '#323499',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  disabledResendText: {
    color: '#A0A0A0',
    textDecorationLine: 'none',
    opacity: 0.6,
  },
});