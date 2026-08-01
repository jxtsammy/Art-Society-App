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
  Image
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ChevronDown, ChevronUp } from 'lucide-react-native';

export default function SignUpScreen({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Dropdown States
  const [userType, setUserType] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const options = ['Student', 'Lecturer'];

  const handleSignInNavigation = () => {
    navigation.navigate('Login');
  };

  const [emailError, setEmailError] = useState('');

  const handleSignUp = () => {
    const lowerEmail = email.toLowerCase();
    const validEmail = lowerEmail.endsWith('@st.knust.edu.gh') || lowerEmail.endsWith('@knust.edu.gh');
    if (!validEmail) {
      setEmailError('Email must be a valid KNUST email (@st.knust.edu.gh for students, @knust.edu.gh for lecturers)');
      return;
    }

    setEmailError('');

    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'PhoneVerification',
          params: { phone: phoneNumber, email: email }
        }
      ],
    });
  };

  const selectUserType = (option) => {
    setUserType(option);
    setIsDropdownOpen(false);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView style={styles.safeArea}>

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

              {/* Centered Avatar Image added on top of the header */}
              <View style={styles.avatarContainer}>
                <Image
                  source={require('../../../assets/SignUp.png')}
                  style={styles.avatar}
                />
              </View>

              {/* Header */}
              <View style={styles.headerContainer}>
                <Text style={styles.title}>Register Account</Text>
                <Text style={styles.subtitle}>Enter your personal data to create your account.</Text>
              </View>

              {/* Form Content */}
              <View style={styles.formContainer}>

                {/* Custom Dropdown Field for User Type */}
                <View style={[styles.inputGroup, isDropdownOpen && { zIndex: 10 }]}>
                  <Text style={styles.label}>User Type</Text>
                  <TouchableOpacity
                    style={styles.dropdownTrigger}
                    onPress={() => setIsDropdownOpen(!isDropdownOpen)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.dropdownTriggerText, !userType && styles.placeholderText]}>
                      {userType || 'Select User Type'}
                    </Text>
                    {isDropdownOpen ? <ChevronUp size={20} color="#707070" /> : <ChevronDown size={20} color="#707070" />}
                  </TouchableOpacity>

                  {isDropdownOpen && (
                    <View style={styles.dropdownMenu}>
                      {options.map((option, index) => (
                        <TouchableOpacity
                          key={option}
                          style={[
                            styles.dropdownItem,
                            index !== options.length - 1 && styles.dropdownItemBorder
                          ]}
                          onPress={() => selectUserType(option)}
                        >
                          <Text style={styles.dropdownItemText}>{option}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                {/* Side-by-Side Name Fields */}
                <View style={styles.rowContainer}>
                  <View style={[styles.inputGroup, styles.flexField]}>
                    <Text style={styles.label}>First Name</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="First Name"
                      placeholderTextColor="#A0A0A0"
                      value={firstName}
                      onChangeText={setFirstName}
                    />
                  </View>

                  <View style={[styles.inputGroup, styles.flexField]}>
                    <Text style={styles.label}>Last Name</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="Last Name"
                      placeholderTextColor="#A0A0A0"
                      value={lastName}
                      onChangeText={setLastName}
                    />
                  </View>
                </View>

                {/* Email Address */}
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>School/Work Email</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#A0A0A0"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                  {emailError ? (
                    <Text style={styles.errorText}>{emailError}</Text>
                  ) : null}
                </View>

                {/* Phone Number Field */}
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Phone Number</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Phone Number"
                    placeholderTextColor="#A0A0A0"
                    keyboardType="phone-pad"
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                  />
                </View>

                {/* Sign Up Action Button */}
                <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
                  <Text style={styles.signUpButtonText}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Footer Bottom Link */}
            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <TouchableOpacity onPress={handleSignInNavigation}>
                <Text style={styles.signInLinkText}>Sign In</Text>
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
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  avatar: {
    width: 160,
    height: 120,
  },
  headerContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111111',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#707070',
    lineHeight: 22,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
  rowContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  flexField: {
    flex: 1,
  },
  inputGroup: {
    marginBottom: 20,
    position: 'relative',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 14,
    marginTop: 6,
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 15,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#111111',
    backgroundColor: '#FFFFFF',
  },
  dropdownTrigger: {
    height: 56,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  dropdownTriggerText: {
    fontSize: 16,
    color: '#111111',
  },
  placeholderText: {
    color: '#A0A0A0',
  },
  dropdownMenu: {
    position: 'absolute',
    top: 88,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 16,
    zIndex: 1000,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dropdownItem: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  dropdownItemBorder: {
    borderBottomWidth: 1,
    borderColor: '#E8E8E8',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#111111',
  },
  signUpButton: {
    backgroundColor: '#323499',
    height: 56,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  signUpButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  footerText: {
    fontSize: 14,
    color: '#333333',
  },
  signInLinkText: {
    fontSize: 14,
    color: '#323499',
    fontWeight: 'bold',
  },
});