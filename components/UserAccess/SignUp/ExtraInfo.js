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
  Image,
  ActivityIndicator,
  Alert
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ChevronDown, ChevronUp, Eye, EyeOff, IdCard } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import api from '../../../api/config';
import { saveTokens, saveUser } from '../../../api/tokenStorage';

export default function SetupProfileScreen({ navigation, route }) {
  const { email } = route.params || { email: '' };
  const [department, setDepartment] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [idCardAsset, setIdCardAsset] = useState(null);

  const [securePassword, setSecurePassword] = useState(true);
  const [secureConfirmPassword, setSecureConfirmPassword] = useState(true);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const departments = ['Publishing Studies', 'Textiles Design', 'Metals Production Design', 'Communication Design', 'Fashion design', 'Ceramic Technology'];

  const [isLoading, setIsLoading] = useState(false);

  const validatePassword = (pass) => {
    const hasLetters = /[a-zA-Z]/.test(pass);
    const hasNumbers = /[0-9]/.test(pass);
    return pass.length > 6 && hasLetters && hasNumbers;
  };

  const handlePickIdCard = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Please allow access to your photos to upload your ID card.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (result.canceled) return;
    setIdCardAsset(result.assets[0]);
  };

  const uploadIdCardToCloudinary = async (asset) => {
    const sigResponse = await api.post('/upload/signature');
    const { signature, timestamp, cloudName, apiKey, folder } = sigResponse.data;

    const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

    const formData = new FormData();
    formData.append('file', {
      uri: asset.uri,
      type: 'image/jpeg',
      name: asset.fileName || 'id-card.jpg',
    });
    formData.append('api_key', apiKey);
    formData.append('timestamp', timestamp);
    formData.append('signature', signature);
    formData.append('folder', folder);

    const uploadResponse = await fetch(uploadUrl, {
      method: 'POST',
      body: formData,
    });

    const uploadResult = await uploadResponse.json();

    if (!uploadResponse.ok) {
      throw new Error(uploadResult.error?.message || 'ID card upload failed.');
    }

    return uploadResult.secure_url;
  };

  const handleFinishSetup = async () => {
    if (!department || !username || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    if (!idCardAsset) {
      Alert.alert('ID Card Required', 'Please upload a photo of your school ID card for verification.');
      return;
    }
    if (!validatePassword(password)) {
      Alert.alert('Weak Password', 'Password must be at least 6 characters long and contain both letters and numbers.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    setIsLoading(true);

    try {
      const idCardUrl = await uploadIdCardToCloudinary(idCardAsset);

      const response = await api.post('/auth/register', {
        username,
        email,
        password,
        idCardUrl,
      });
      const { accessToken, refreshToken, user } = response.data;
      await saveTokens(accessToken, refreshToken);
      await saveUser(user);

      setIsLoading(false);
      navigation.reset({
        index: 0,
        routes: [{ name: 'SignupSuccess' }],
      });
    } catch (error) {
      setIsLoading(false);
      const message = error.response?.data?.error || error.message || 'Something went wrong. Please try again.';
      Alert.alert('Registration Failed', message);
    }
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

              <View style={styles.avatarContainer}>
                <Image
                  source={require('../../../assets/header.jpg')}
                  style={styles.avatar}
                />
              </View>

              <View style={styles.headerContainer}>
                <Text style={styles.title}>Complete Profile Setup</Text>
                <Text style={styles.subtitle}>Finish setting up your account details to continue.</Text>
              </View>

              <View style={styles.formContainer}>

                <View style={[styles.inputGroup, isDropdownOpen && { zIndex: 10 }]}>
                  <Text style={styles.label}>Department</Text>
                  <TouchableOpacity
                    style={styles.dropdownTrigger}
                    onPress={() => setIsDropdownOpen(!isDropdownOpen)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.dropdownTriggerText, !department && styles.placeholderText]}>
                      {department || 'Select Department'}
                    </Text>
                    {isDropdownOpen ? <ChevronUp size={20} color="#707070" /> : <ChevronDown size={20} color="#707070" />}
                  </TouchableOpacity>

                  {isDropdownOpen && (
                    <View style={styles.dropdownMenu}>
                      {departments.map((dept, index) => (
                        <TouchableOpacity
                          key={dept}
                          style={[
                            styles.dropdownItem,
                            index !== departments.length - 1 && styles.dropdownItemBorder
                          ]}
                          onPress={() => {
                            setDepartment(dept);
                            setIsDropdownOpen(false);
                          }}
                        >
                          <Text style={styles.dropdownItemText}>{dept}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Username</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter Username"
                    placeholderTextColor="#A0A0A0"
                    autoCapitalize="none"
                    value={username}
                    onChangeText={setUsername}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.passwordWrapper}>
                    <TextInput
                      style={styles.passwordInput}
                      placeholder="Password"
                      placeholderTextColor="#A0A0A0"
                      secureTextEntry={securePassword}
                      autoCapitalize="none"
                      value={password}
                      onChangeText={setPassword}
                    />
                    <TouchableOpacity
                      style={styles.iconButton}
                      onPress={() => setSecurePassword(!securePassword)}
                    >
                      {securePassword ? <EyeOff size={20} color="#707070" /> : <Eye size={20} color="#707070" />}
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.hintText}>Must be &gt; 6 characters with letters and numbers.</Text>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Confirm Password</Text>
                  <View style={styles.passwordWrapper}>
                    <TextInput
                      style={styles.passwordInput}
                      placeholder="Confirm Password"
                      placeholderTextColor="#A0A0A0"
                      secureTextEntry={secureConfirmPassword}
                      autoCapitalize="none"
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                    />
                    <TouchableOpacity
                      style={styles.iconButton}
                      onPress={() => setSecureConfirmPassword(!secureConfirmPassword)}
                    >
                      {secureConfirmPassword ? <EyeOff size={20} color="#707070" /> : <Eye size={20} color="#707070" />}
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>School ID Card</Text>
                  <TouchableOpacity style={styles.idCardPicker} onPress={handlePickIdCard}>
                    {idCardAsset ? (
                      <Image source={{ uri: idCardAsset.uri }} style={styles.idCardPreview} resizeMode="cover" />
                    ) : (
                      <View style={styles.idCardPlaceholder}>
                        <IdCard size={32} color="#8E8E93" />
                        <Text style={styles.idCardPlaceholderText}>Tap to upload your ID card photo</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                  <Text style={styles.hintText}>Required for account verification.</Text>
                </View>

                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleFinishSetup}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Text style={styles.submitButtonText}>Complete Setup</Text>
                  )}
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
  keyboardView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 28,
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
    width: 350,
    height: 70,
    borderRadius: 15,
  },
  headerContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111111',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#707070',
    lineHeight: 22,
  },
  formContainer: {
    width: '100%',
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
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  passwordInput: {
    flex: 1,
    height: 56,
    fontSize: 16,
    color: '#111111',
  },
  iconButton: {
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
  idCardPicker: {
    width: '100%',
    height: 160,
    borderRadius: 15,
    backgroundColor: '#F2F2F7',
    overflow: 'hidden',
  },
  idCardPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  idCardPlaceholderText: {
    marginTop: 8,
    fontSize: 13,
    color: '#8E8E93',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  idCardPreview: {
    width: '100%',
    height: '100%',
  },
  submitButton: {
    backgroundColor: '#323499',
    height: 56,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,

  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
