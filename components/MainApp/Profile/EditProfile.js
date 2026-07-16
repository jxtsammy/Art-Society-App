import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
  Alert,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { ChevronLeft, Plus, ChevronDown, ChevronUp, User } from 'lucide-react-native';

const DEPARTMENTS = [
  'Industrial Art',
  'Painting and Sculpture',
  'Communication Design',
  'Publishing Studies',
  'Architecture',
  'Planning',
  'Land Economy',
  'Construction Technology and Management',
];

export default function EditProfile({ navigation }) {
  const [firstName, setFirstName] = useState('Julia');
  const [lastName, setLastName] = useState('Sallo');
  const [userType] = useState('Student');
  const [email, setEmail] = useState('julia.sallo@knust.edu.gh');
  const [phoneNumber, setPhoneNumber] = useState('+233 50 000 0000');
  const [department, setDepartment] = useState('Computer Engineering');
  const [username, setUsername] = useState('juliasallo');
  const [profileImage, setProfileImage] = useState(null);

  // Dropdown expansion state
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'We need access to your gallery to update your profile photo.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleUpdate = () => {
    Alert.alert('Success', 'Profile updated successfully!');
    navigation.navigate('ProfileUpdatedMessage')
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Row 1: Top Navigation Controls */}
      <View style={styles.navigationRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <ChevronLeft size={24} color="#ffffff" strokeWidth={3} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Row 2: Page Header Title & Subtitle */}
        <View style={styles.headerTextContainer}>
          <Text style={styles.titleText}>Edit your profile</Text>
          <Text style={styles.subtitleText}>
            Keep your personal details, role, and department up to date to ensure accurate account verification.
          </Text>
        </View>

        {/* Profile Picture Upload Container */}
        <View style={styles.avatarSection}>
          <TouchableOpacity style={styles.avatarWrapper} onPress={pickImage} activeOpacity={0.9}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <User size={50} color="#737373" strokeWidth={1.5} />
              </View>
            )}
            <View style={styles.plusBadge}>
              <Plus size={16} color="#FFFFFF" strokeWidth={3} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Input Fields Form */}
        <View style={styles.form}>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>First name</Text>
            <TextInput
              style={styles.input}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="First name"
              placeholderTextColor="#A3A3A3"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Last name</Text>
            <TextInput
              style={styles.input}
              value={lastName}
              onChangeText={setLastName}
              placeholder="Last name"
              placeholderTextColor="#A3A3A3"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>User type</Text>
            <TextInput
              style={[styles.input, styles.disabledInput]}
              value={userType}
              editable={false}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>School or work email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="name@knust.edu.gh"
              placeholderTextColor="#A3A3A3"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone number</Text>
            <TextInput
              style={styles.input}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
              placeholder="Phone number"
              placeholderTextColor="#A3A3A3"
            />
          </View>

          {/* Department (Inline Expandable Dropdown) */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Department</Text>
            <TouchableOpacity
              style={[
                styles.dropdownSelector,
                dropdownOpen && styles.dropdownSelectorActive
              ]}
              onPress={() => setDropdownOpen(!dropdownOpen)}
              activeOpacity={0.8}
            >
              <Text style={styles.dropdownValue}>{department || 'Select Department'}</Text>
              {dropdownOpen ? (
                <ChevronUp size={20} color="#323499" />
              ) : (
                <ChevronDown size={20} color="#737373" />
              )}
            </TouchableOpacity>

            {/* Inline Dropdown Menu */}
            {dropdownOpen && (
              <View style={styles.dropdownMenu}>
                {DEPARTMENTS.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.dropdownItem,
                      item === department && styles.selectedDropdownItem
                    ]}
                    onPress={() => {
                      setDepartment(item);
                      setDropdownOpen(false);
                    }}
                  >
                    <Text style={[
                      styles.dropdownItemText,
                      item === department && styles.selectedDropdownItemText
                    ]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              placeholder="Username"
              placeholderTextColor="#A3A3A3"
            />
          </View>

        </View>
      </ScrollView>

      {/* Action Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.updateButton} onPress={handleUpdate} activeOpacity={0.9}>
          <Text style={styles.updateButtonText}>Update</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  navigationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    height: 60,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#323499',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  headerTextContainer: {
    marginTop: 12,
    marginBottom: 8,
  },
  titleText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1C1C1E',
    lineHeight: 36,
    marginBottom: 8,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-condensed',
  },
  subtitleText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  avatarSection: {
    alignItems: 'center',
    marginVertical: 24,
  },
  avatarWrapper: {
    position: 'relative',
    width: 100,
    height: 100,
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#323499',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  form: {
    marginTop: 8,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 8,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#1F2937',
    backgroundColor: '#FFFFFF',
  },
  disabledInput: {
    backgroundColor: '#F3F4F6',
    borderColor: '#E5E7EB',
    color: '#9CA3AF',
  },
  dropdownSelector: {
    height: 52,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  dropdownSelectorActive: {
    borderColor: '#323499',
    borderWidth: 1.5,
  },
  dropdownValue: {
    fontSize: 15,
    color: '#1F2937',
  },
  dropdownMenu: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    // Elevation shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  dropdownItem: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  selectedDropdownItem: {
    backgroundColor: '#EBF5F3',
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#4B5563',
  },
  selectedDropdownItemText: {
    color: '#323499',
    fontWeight: '600',
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
  },
  updateButton: {
    backgroundColor: '#323499',
    height: 54,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});