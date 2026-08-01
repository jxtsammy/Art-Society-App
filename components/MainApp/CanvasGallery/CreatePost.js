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
import { ArrowLeft, ImagePlus } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import api from '../../../api/config';

const MAX_VIDEO_SECONDS = 60;

export default function CreatePostScreen({ navigation }) {
  const [pickedAsset, setPickedAsset] = useState(null); // { uri, type, fileName }
  const [caption, setCaption] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleBack = () => {
    navigation.goBack();
  };

  const handlePickMedia = async () => {
    setErrorMessage('');

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setErrorMessage('Permission to access your photos/videos is required.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      quality: 0.8,
      videoMaxDuration: MAX_VIDEO_SECONDS,
    });

    if (result.canceled) return;

    const asset = result.assets[0];

    // enforce the 60-second video limit ourselves too, in case the OS picker doesn't restrict it
    if (asset.type === 'video' && asset.duration && asset.duration / 1000 > MAX_VIDEO_SECONDS) {
      setErrorMessage('Videos must be 60 seconds or shorter.');
      return;
    }

    setPickedAsset(asset);
  };

  const uploadToCloudinary = async (asset) => {
    const sigResponse = await api.post('/upload/signature');
    const { signature, timestamp, cloudName, apiKey, folder } = sigResponse.data;

    const isVideo = asset.type === 'video';
    const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/${isVideo ? 'video' : 'image'}/upload`;

    const formData = new FormData();
    formData.append('file', {
      uri: asset.uri,
      type: isVideo ? 'video/mp4' : 'image/jpeg',
      name: asset.fileName || (isVideo ? 'upload.mp4' : 'upload.jpg'),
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
      throw new Error(uploadResult.error?.message || 'Upload to Cloudinary failed.');
    }

    return uploadResult.secure_url;
  };

  const handleSubmit = async () => {
    if (!pickedAsset) {
      setErrorMessage('Please choose a photo or video first.');
      return;
    }

    setErrorMessage('');
    setIsLoading(true);

    try {
      const mediaUrl = await uploadToCloudinary(pickedAsset);

      await api.post('/posts', {
        mediaUrl,
        caption: caption.trim() || undefined,
      });

      setIsLoading(false);
      Alert.alert('Success', 'Your post has been shared!');
      navigation.goBack();
    } catch (error) {
      setIsLoading(false);
      const message = error.response?.data?.error || error.message || 'Something went wrong. Please try again.';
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
        <Text style={styles.navTitle}>New Post</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={styles.pickerBox} onPress={handlePickMedia} disabled={isLoading}>
          {pickedAsset ? (
            pickedAsset.type === 'video' ? (
              <View style={styles.videoPreviewPlaceholder}>
                <Text style={styles.videoPreviewText}>Video selected</Text>
                <Text style={styles.videoPreviewSubtext}>{pickedAsset.fileName || 'video.mp4'}</Text>
              </View>
            ) : (
              <Image source={{ uri: pickedAsset.uri }} style={styles.preview} resizeMode="cover" />
            )
          ) : (
            <View style={styles.pickerPlaceholder}>
              <ImagePlus size={40} color="#8E8E93" />
              <Text style={styles.pickerPlaceholderText}>Tap to choose a photo or video</Text>
              <Text style={styles.pickerPlaceholderSubtext}>Videos must be 60 seconds or shorter</Text>
            </View>
          )}
        </TouchableOpacity>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Caption</Text>
          <TextInput
            style={[styles.input, styles.captionInput]}
            placeholder="Write a caption..."
            placeholderTextColor="#A0A0A0"
            value={caption}
            onChangeText={setCaption}
            multiline
            editable={!isLoading}
          />
        </View>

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
            <Text style={styles.submitButtonText}>Share Post</Text>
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
  pickerBox: {
    width: '100%',
    height: 260,
    borderRadius: 15,
    backgroundColor: '#F2F2F7',
    marginBottom: 20,
    overflow: 'hidden',
  },
  pickerPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerPlaceholderText: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: '600',
    color: '#111111',
  },
  pickerPlaceholderSubtext: {
    marginTop: 4,
    fontSize: 12,
    color: '#8E8E93',
  },
  videoPreviewPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111111',
  },
  videoPreviewText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  videoPreviewSubtext: {
    color: '#CCCCCC',
    fontSize: 12,
    marginTop: 4,
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  inputGroup: {
    marginBottom: 20,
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
  captionInput: {
    height: 100,
    paddingTop: 16,
    textAlignVertical: 'top',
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
