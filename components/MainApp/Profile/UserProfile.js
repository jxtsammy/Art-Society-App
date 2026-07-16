import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  StatusBar,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PlusSquare, User, Settings } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');
const GRID_ITEM_SIZE = width / 3;

const INITIAL_POSTS = [
  {
    id: 'p1',
    image:
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=500',
    author: 'val.bark',
    caption: 'Vintage collection finds from this weekend market 🧸✨',
  },
  {
    id: 'p2',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=500',
    author: 'val.bark',
    caption: 'Stunning emerald entryways in the heart of town.',
  },
  {
    id: 'p3',
    image:
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=500',
    author: 'val.bark',
    caption: 'Expressionism and raw textures in motion.',
  },
  {
    id: 'p4',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=500',
    author: 'val.bark',
    caption: 'Studio setup and creative color iterations.',
  },
  {
    id: 'p5',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=500',
    author: 'val.bark',
    caption: 'Serene shores and horizon views.',
  },
  {
    id: 'p6',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500',
    author: 'val.bark',
    caption: 'Golden hour captures and deep profiles.',
  },
];

export default function ProfileScreen({ navigation }) {
  const [posts] = useState(INITIAL_POSTS);
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header Navigation Bar */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.usernameSelector}>
          <Text style={styles.headerUsername}>ssallo</Text>
        </TouchableOpacity>

        <View style={styles.headerRightActions}>
          <TouchableOpacity style={styles.headerIconBtn}>
            <PlusSquare size={24} color="#111111" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerIconBtn}
            onPress={() => navigation.navigate('Settings')}>
            <Settings size={24} color="#111111" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main Profile Stat Statistics Row */}
        <View style={styles.profileSummaryRow}>
          <View style={styles.profileAvatarFallback}>
            <User size={48} color="#8E8E93" />
          </View>

          <View style={styles.statsContainerRow}>
            <View style={styles.statItemCell}>
              <Text style={styles.statCountValue}>{posts.length}</Text>
              <Text style={styles.statLabelText}>Posts</Text>
            </View>
            <View style={styles.statItemCell}>
              <Text style={styles.statCountValue}>603</Text>
              <Text style={styles.statLabelText}>Followers</Text>
            </View>
            <View style={styles.statItemCell}>
              <Text style={styles.statCountValue}>1206</Text>
              <Text style={styles.statLabelText}>Following</Text>
            </View>
          </View>
        </View>

        {/* Bio Text Meta Section */}
        <View style={styles.bioBlockContent}>
          <Text style={styles.profileDisplayName}>Samuel Sallo</Text>
          <Text style={styles.bioLineText}>Graphic Designer | Web Developer | Mobile Developer | Project Manager</Text>
        </View>

        {/* Edit Action Button Links Component */}
        <View style={styles.actionButtonContainer}>
          <TouchableOpacity style={styles.editProfileButton}>
            <Text style={styles.editProfileButtonText}>Edit profile</Text>
          </TouchableOpacity>
        </View>

        {/* Dynamic Workspace Container: Grid vs Empty State */}
        {posts.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Image
              source={require('../../../assets/noProfilePost.png')}
              style={styles.emptyStateAssetImage}
            />
            <Text style={styles.emptyTitleText}>No Posts Yet</Text>
            <Text style={styles.emptySubTitleText}>
              When you share photos, they will appear on your profile screen
              here.
            </Text>
          </View>
        ) : (
          <View style={styles.mediaGridWrapper}>
            {posts.map((post) => (
              <TouchableOpacity
                key={post.id}
                style={styles.gridImageCellTarget}
                onPress={() => setSelectedPost(post)}>
                <Image
                  source={{ uri: post.image }}
                  style={styles.gridImageThumbnail}
                />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      <Modal
        visible={selectedPost !== null}
        transparent={true}
        animationType="fade"
        statusBarTranslucent={true}
        onRequestClose={() => setSelectedPost(null)}>
        {/* High-fidelity backdrop overlay fallback for multi-platform Snack compilation */}
        <TouchableOpacity
          style={styles.modalFullViewportOverlay}
          activeOpacity={1}
          onPress={() => setSelectedPost(null)}>
          {selectedPost && (
            <TouchableOpacity style={styles.cardContainer} activeOpacity={1}>
              <View style={styles.cardHeader}>
                <View style={styles.cardAvatarFallback}>
                  <User size={16} color="#8E8E93" />
                </View>
                <Text style={styles.cardAuthorName}>{selectedPost.author}</Text>
              </View>

              <Image
                source={{ uri: selectedPost.image }}
                style={styles.cardImageMain}
              />

              <View style={styles.cardCaptionBlock}>
                <Text style={styles.captionText}>
                  <Text style={styles.captionAuthorName}>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },
  usernameSelector: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  headerUsername: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111111'
  },
  headerRightActions: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  headerIconBtn: {
    marginLeft: 20,
    padding: 2
  },
  profileSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 12,
    justifyContent: 'space-between',
  },
  profileAvatarFallback: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainerRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginLeft: 20,
  },
  statItemCell: {
    alignItems: 'center'
  },
  statCountValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111'
  },
  statLabelText: {
    fontSize: 13,
    color: '#666666',
    marginTop: 2
  },
  bioBlockContent: {
    paddingHorizontal: 16,
    marginTop: 14
  },
  profileDisplayName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  bioLineText: {
    fontSize: 14,
    color: '#111111',
    lineHeight: 20,
    width: 250
  },
  actionButtonContainer: {
    paddingHorizontal: 16,
    marginTop: 16
  },
  editProfileButton: {
    backgroundColor: '#323499',
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editProfileButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff'
  },

  mediaGridWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 24
  },
  gridImageCellTarget: {
    width: GRID_ITEM_SIZE,
    height: GRID_ITEM_SIZE,
    padding: 0.5,
  },
  gridImageThumbnail: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 44,
    paddingVertical: 10,
  },
  emptyStateAssetImage: {
    width: 350,
    height: 350,
    resizeMode: 'contain',
    marginBottom: 5,
  },
  emptyTitleText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubTitleText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 30,
  },

  // Beautiful high-opacity smooth glass overlay safe for browser and hardware device testing
  modalFullViewportOverlay: {
    flex: 1,
    width: width,
    height: height,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  cardContainer: {
    width: width - 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFFFFF',
  },
  cardAvatarFallback: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  cardAuthorName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111111'
  },
  cardImageMain: {
    width: '100%',
    height: width - 48,
    resizeMode: 'cover'
  },
  cardCaptionBlock: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 16,
  },
  captionText: {
    fontSize: 14,
    color: '#111111',
    lineHeight: 18
  },
  captionAuthorName: { fontWeight: '700' },
});
