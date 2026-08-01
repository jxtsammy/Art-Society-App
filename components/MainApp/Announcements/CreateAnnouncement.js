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
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react-native';
import api from '../../../api/config';

const DEPARTMENTS = [
  'Publishing Studies',
  'Textiles Design',
  'Metals Production Design',
  'Communication Design',
  'Fashion Design',
  'Ceramic Technology',
];

export default function CreateAnnouncementScreen({ navigation }) {
  const [department, setDepartment] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSubmit = async () => {
    if (!department) {
      setErrorMessage('Please select a department.');
      return;
    }
    if (!content.trim()) {
      setErrorMessage('Please write an announcement.');
      return;
    }

    setErrorMessage('');
    setIsLoading(true);

    try {
      await api.post('/announcements', {
        department,
        content: content.trim(),
        imageUrl: imageUrl.trim() || undefined,
      });

      setIsLoading(false);
      Alert.alert('Success', 'Your announcement has been posted!');
      navigation.goBack();
    } catch (error) {
      setIsLoading(false);
      const message = error.response?.data?.error || 'Something went wrong. Please try again.';
      setErrorMessage(message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.navBar}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <ArrowLeft size={24} color="#111111" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>New Announcement</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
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
              {DEPARTMENTS.map((dept, index) => (
                <TouchableOpacity
                  key={dept}
                  style={[
                    styles.dropdownItem,
                    index !== DEPARTMENTS.length - 1 && styles.dropdownItemBorder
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
          <Text style={styles.label}>Announcement</Text>
          <TextInput
            style={[styles.input, styles.contentInput]}
            placeholder="Write your announcement..."
            placeholderTextColor="#A0A0A0"
            value={content}
            onChangeText={setContent}
            multiline
            editable={!isLoading}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Image URL (optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="https://example.com/image.jpg"
            placeholderTextColor="#A0A0A0"
            autoCapitalize="none"
            value={imageUrl}
            onChangeText={setImageUrl}
            editable={!isLoading}
          />
        </View>

        {imageUrl.trim() ? (
          <Image source={{ uri: imageUrl.trim() }} style={styles.preview} resizeMode="cover" />
        ) : null}

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        <TouchableOpacity
          style={[styles.submitButton, isLoading && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.submitButtonText}>Post Announcement</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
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
  navTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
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
  contentInput: {
    height: 120,
    paddingTop: 16,
    textAlignVertical: 'top',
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
  preview: {
    width: '100%',
    height: 200,
    borderRadius: 15,
    marginBottom: 20,
    backgroundColor: '#F2F2F7',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#323499',
    height: 56,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.8,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
