import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Image,
  StatusBar,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, PlusSquare, User } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');
const COLUMN_WIDTH = width / 2;

const CATEGORIES = [
  'All',
  'Graphic Design',
  'Poetry',
  'Colorist',
  'Sculpture',
  'Videography',
  '3D animation',
  'Photography',
  '2D animation',
  'Fine Art',
  'Digital Illustration',
  'Other'
];

const GALLERY_POSTS = [
  {
    id: '1',
    category: 'Graphic Design',
    image:
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=500',
    author: 'val.bark',
    caption: 'Vintage editorial print layouts and typeface specs.',
  },
  {
    id: '2',
    category: 'Fine Art',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=500',
    author: 'elena.design',
    caption: 'Stunning architecture captures and structure depth.',
  },
  {
    id: '3',
    category: 'Photography',
    image:
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=500',
    author: 'mario_art',
    caption: 'Vibrant custom textures and expressionism studies.',
  },
  {
    id: '4',
    category: 'Digital Illustration',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=500',
    author: 'lucas_creations',
    caption: 'Studio paint sessions and continuous color lines.',
  },
  {
    id: '5',
    category: 'Sculpture',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=500',
    author: 'ana.sculpts',
    caption: 'Serene landscapes matching dimensional depth models.',
  },
  {
    id: '6',
    category: '3D animation',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500',
    author: 'frame_by_frame',
    caption: 'Abstract lighting setups and character models.',
  },
];

export default function StoreGalleryScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Post creation handler setup
  const handleCreateNewPost = () => {
    // Replace with your creation navigation or sheet trigger logic:
    // navigation.navigate('CreatePostScreen');
    Alert.alert('Create Post', 'Redirecting to canvas creation studio.');
  };

  const filteredPosts = GALLERY_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === 'All' || post.category === selectedCategory;
    const matchesUsername = post.author
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesUsername;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header Module */}
      <View style={styles.lightHeaderWrapper}>
        <View style={styles.topBarActions}>
          <Text style={styles.mainTitleText}>Creativity Canvas</Text>
          <TouchableOpacity
            style={styles.iconPaddingButton}
            onPress={handleCreateNewPost}>
            <PlusSquare size={26} color="#111111" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBarInputContainer}>
          <Search size={18} color="#8E8E93" style={styles.searchInnerIcon} />
          <TextInput
            style={styles.textInputBox}
            placeholder="Search by username"
            placeholderTextColor="#8E8E93"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
        </View>

        {/* Horizontal Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScrollList}>
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.categoryPillNode,
                  isActive && styles.categoryActivePillNode,
                ]}>
                <Text
                  style={[
                    styles.categoryPillText,
                    isActive && styles.categoryActivePillText,
                  ]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Content Workspace Grid or Empty State Fallback */}
      {filteredPosts.length === 0 ? (
        <ScrollView
          contentContainerStyle={styles.emptyContainer}
          showsVerticalScrollIndicator={false}>
          <Image
            source={require('../../../assets/noCanvas.png')}
            style={styles.emptyStateAssetImage}
          />
          <Text style={styles.emptyTitleText}>No Canvas Available</Text>
          <Text style={styles.emptySubTitleText}>
            There are no creativity canvases to display.
          </Text>
        </ScrollView>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.gridVerticalContainer}>
          <View style={styles.gridFlexibleRow}>
            {filteredPosts.map((post) => (
              <TouchableOpacity
                key={post.id}
                activeOpacity={0.9}
                style={styles.gridImageCellWrapper}
                onPress={() => setSelectedPost(post)}>
                <Image
                  source={{ uri: post.image }}
                  style={styles.gridItemThumbnailImage}
                />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}

      {/* Preview Overlay Modal */}
      <Modal
        visible={selectedPost !== null}
        transparent={true}
        animationType="fade"
        statusBarTranslucent={true}
        onRequestClose={() => setSelectedPost(null)}>
        <TouchableOpacity
          style={styles.modalViewportBackdrop}
          activeOpacity={1}
          onPress={() => setSelectedPost(null)}>
          {selectedPost && (
            <TouchableOpacity style={styles.modalCardWrapper} activeOpacity={1}>
              <View style={styles.modalCardHeader}>
                <View style={styles.cardHeaderAvatarFallback}>
                  <User size={18} color="#8E8E93" />
                </View>
                <View style={styles.metaAuthorTextStack}>
                  <Text style={styles.authorProfileNameText}>
                    {selectedPost.author}
                  </Text>
                  <Text style={styles.subCategoryMetaText}>
                    {selectedPost.category}
                  </Text>
                </View>
              </View>

              <Image
                source={{ uri: selectedPost.image }}
                style={styles.modalContentMainImage}
              />

              <View style={styles.cardCaptionDetailsBlock}>
                <Text style={styles.captionRegularParagraphText}>
                  <Text style={styles.boldAuthorInlineSpan}>
                    {selectedPost.author}{' '}
                  </Text>
                  {selectedPost.caption}
                </Text>
              </View>
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  lightHeaderWrapper: {
    backgroundColor: '#FFFFFF',
    paddingTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  topBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  mainTitleText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111111',
    letterSpacing: -0.5,
  },
  iconPaddingButton: { padding: 2 },
  searchBarInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    height: 38,
    marginHorizontal: 16,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchInnerIcon: {
    marginRight: 8
  },
  textInputBox: {
    flex: 1,
    color: '#111111',
    fontSize: 16,
    padding: 0
  },
  categoriesScrollList: {
    paddingHorizontal: 12,
    alignItems: 'center'
  },
  categoryPillNode: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    marginHorizontal: 4,
  },
  categoryActivePillNode: {
    backgroundColor: '#323499',
    borderColor: '#323499',
  },
  categoryPillText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: '500'
  },
  categoryActivePillText: {
    color: '#FFFFFF',
    fontWeight: '600'
  },

  // Grid Styles
  gridVerticalContainer: {
    paddingVertical: 1
  },
  gridFlexibleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  gridImageCellWrapper: {
    width: COLUMN_WIDTH,
    height: COLUMN_WIDTH * 1.25,
    padding: 0.5,
    backgroundColor: '#F2F2F7',
  },
  gridItemThumbnailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  // Empty State Layout
  emptyContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 44,
    paddingVertical: 20,
    marginBottom: 100,
  },
  emptyStateAssetImage: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  emptyTitleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111111',
    textAlign: 'center',
  },
  emptySubTitleText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },

  // Modal View Overlay Styles
  modalViewportBackdrop: {
    flex: 1,
    width: width,
    height: height,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalCardWrapper: {
    width: width - 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
  modalCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5EA',
  },
  cardHeaderAvatarFallback: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  metaAuthorTextStack: {
    justifyContent: 'center'
  },
  authorProfileNameText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111111'
  },
  subCategoryMetaText: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 1,
    fontWeight: '500',
  },
  modalContentMainImage: {
    width: '100%',
    height: width - 40,
    resizeMode: 'cover',
  },
  cardCaptionDetailsBlock: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 18,
  },
  captionRegularParagraphText: {
    fontSize: 14,
    color: '#2C2C2E',
    lineHeight: 19,
  },
  boldAuthorInlineSpan: {
    fontWeight: '700',
    color: '#111111'
  },
});
