import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ChevronLeft,
  Megaphone,
  Heart,
  MessageCircle,
  Bookmark,
  X,
} from 'lucide-react-native';

import CommentsPanel from './CommentsPanel';
import api from '../../../api/config';

const { width, height } = Dimensions.get('window');
const COLUMN_SIZE = width / 3 - 2;

export default function OtherUserProfileScreen({ route, navigation }) {
  const { userData } = route.params || {
    userData: {
      id: '2',
      name: 'Michael Boateng',
      username: 'mike.boateng',
      department: 'Communication Design',
      userType: 'Student',
      avatar:
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150',
      bio: 'Creative designer and active division coordinator based in Kumasi. Passionate about UI/UX, product styling, and creating sustainable technology architectures.',
    },
  };

  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(15800);

  const [feedVisible, setFeedVisible] = useState(false);
  const [initialScrollIndex, setInitialScrollIndex] = useState(0);

  const [commentPanelVisible, setCommentPanelVisible] = useState(false);
  const [activePost, setActivePost] = useState(null);

  const feedScrollRef = useRef(null);

  const [canvases, setCanvases] = useState([
    {
      id: 'c1',
      title: 'Minimalist Branding Mockup',
      category: 'Branding • Communication Design',
      description:
        'An exploration of high-contrast physical print mockups for independent fashion journals.',
      image:
        'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=500',
      likes: 124,
      isLiked: false,
      comments: [],
    },
    {
      id: 'c2',
      title: 'Structural Architecture Study',
      category: 'Photography • Textiles Design',
      description:
        'Documenting modern concrete layouts and hard geometric angles found on campus paths.',
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500',
      likes: 98,
      isLiked: false,
      comments: [],
    },
    {
      id: 'c3',
      title: 'Abstract UI Design Layout',
      category: 'UI/UX • Graphic Design',
      description:
        'Translating classic editorial typography into clean functional mobile components.',
      image:
        'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=500',
      likes: 210,
      isLiked: false,
      comments: [],
    },
  ]);

  const handleFollowToggle = async () => {
    const willFollow = !isFollowing;

    // optimistic UI update
    setIsFollowing(willFollow);
    setFollowersCount((prev) => (willFollow ? prev + 1 : prev - 1));

    try {
      if (willFollow) {
        await api.post(`/users/${userData.id}/follow`);
      } else {
        await api.delete(`/users/${userData.id}/follow`);
      }
    } catch (error) {
      console.error('Failed to toggle follow:', error);
      // revert on failure
      setIsFollowing(!willFollow);
      setFollowersCount((prev) => (willFollow ? prev - 1 : prev + 1));
    }
  };

  const handleMegaphonePress = () => {
    navigation.navigate('MainTabs', { screen: 'Announcements' });
  };

  const handleCanvasThumbnailPress = (index) => {
    setInitialScrollIndex(index);
    setFeedVisible(true);
  };

  const handleFeedLayout = () => {
    if (feedScrollRef.current) {
      setTimeout(() => {
        feedScrollRef.current.scrollTo({
          y: initialScrollIndex * (width + 210),
          animated: false,
        });
      }, 16);
    }
  };

  const formatCount = (num) => {
    return num >= 1000 ? (num / 1000).toFixed(1) + 'k' : num;
  };

  const handleLikeToggle = (id) => {
    setCanvases((prevCanvases) =>
      prevCanvases.map((post) => {
        if (post.id === id) {
          return {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          };
        }
        return post;
      })
    );
  };

  const handleDoubleTap = (id) => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    if (lastTap && now - lastTap < DOUBLE_PRESS_DELAY) {
      setCanvases((prevCanvases) =>
        prevCanvases.map((post) => {
          if (post.id === id && !post.isLiked) {
            return { ...post, isLiked: true, likes: post.likes + 1 };
          }
          return post;
        })
      );
    } else {
      lastTap = now;
    }
  };
  let lastTap = null;

  const handleOpenComments = (post) => {
    setActivePost(post);
    setCommentPanelVisible(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Main Profile Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.headerIconContainer}
          onPress={() => navigation.goBack()}>
          <ChevronLeft size={26} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerUsername} numberOfLines={1}>
          {userData.username}
        </Text>

        <View style={styles.headerRightActions}>
          <TouchableOpacity
            style={styles.headerIconContainer}
            onPress={handleMegaphonePress}>
            <Megaphone size={22} color="#111111" style={styles.megaphoneIcon} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Profile Statistics */}
        <View style={styles.profileMetaRow}>
          <View style={styles.avatarGradientRing}>
            <Image
              source={{ uri: userData.avatar }}
              style={styles.profileAvatar}
            />
          </View>

          <View style={styles.statsLayoutContainer}>
            <View style={styles.statItemCell}>
              <Text style={styles.statValueText}>{canvases.length}</Text>
              <Text style={styles.statLabelText}>Canvases</Text>
            </View>

            <View style={styles.statItemCell}>
              <Text style={styles.statValueText}>
                {formatCount(followersCount)}
              </Text>
              <Text style={styles.statLabelText}>Followers</Text>
            </View>

            <View style={styles.statItemCell}>
              <Text style={styles.statValueText}>2,074</Text>
              <Text style={styles.statLabelText}>Following</Text>
            </View>
          </View>
        </View>

        {/* Biography Block */}
        <View style={styles.bioWrapperContainer}>
          <View style={styles.nameBadgeRow}>
            <Text style={styles.userRealNameText}>{userData.name}</Text>
            <View
              style={[
                styles.badgeFrame,
                userData.userType === 'Lecturer'
                  ? styles.lecturerBadge
                  : styles.studentBadge,
              ]}>
              <Text style={styles.badgeText}>{userData.userType}</Text>
            </View>
          </View>

          <Text style={styles.userBioParagraphText}>
            {userData.bio || 'No bio written yet.'}
          </Text>

          <Text style={styles.departmentLabelText}>
            Department of {userData.department}
          </Text>

          <Text style={styles.mutualFollowersText}>
            Followed by <Text style={styles.boldText}>marinagoni</Text>,{' '}
            <Text style={styles.boldText}>alepaul</Text> and 67 others
          </Text>
        </View>

        {/* Connection Action Buttons */}
        <View style={styles.actionsButtonRow}>
          <TouchableOpacity
            style={[
              styles.primaryActionBtn,
              isFollowing ? styles.unfollowBtnBg : styles.followBtnBg,
            ]}
            onPress={handleFollowToggle}>
            <Text
              style={[
                styles.primaryActionBtnText,
                isFollowing && styles.unfollowBtnText,
              ]}>
              {isFollowing ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryActionBtn}>
            <Text style={styles.secondaryActionBtnText}>Email</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dividerLine} />

        {/* Canvases Thumbnail Grid Area */}
        {canvases.length === 0 ? (
          <View style={styles.emptyCanvasesContainer}>
            <Image
              source={require('../../../assets/noArtisteCanvases.png')}
              style={styles.emptyCanvasesImage}
            />
            <Text style={styles.emptyCanvasesTitle}>No Canvases Yet</Text>
            <Text style={styles.emptyCanvasesSubtitle}>
              When {userData.name.split(' ')[0]} shares a creative canvas, it
              will appear right here.
            </Text>
          </View>
        ) : (
          <View style={styles.gridContainer}>
            {canvases.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={styles.gridItemTouch}
                onPress={() => handleCanvasThumbnailPress(index)}>
                <Image source={{ uri: item.image }} style={styles.gridImage} />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Full-Screen Scrollable Feed Container (Absolute View Overlay) */}
      {feedVisible && (
        <View style={styles.feedAbsoluteContainer} onLayout={handleFeedLayout}>
          <SafeAreaView style={{ flex: 1 }} edges={['top']}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.feedModalHeaderTitle}>
                Creativity Canvas
              </Text>
              <TouchableOpacity
                onPress={() => setFeedVisible(false)}
                style={styles.modalHeaderCloseBtn}>
                <X size={24} color="#111111" />
              </TouchableOpacity>
            </View>

            <ScrollView
              ref={feedScrollRef}
              showsVerticalScrollIndicator={false}>
              {canvases.map((post) => (
                <View key={post.id} style={styles.instaPostCard}>
                  <View style={styles.instaPostHeader}>
                    <View style={styles.headerMetadataRow}>
                      <Image
                        source={{ uri: userData.avatar }}
                        style={styles.instaHeaderAvatar}
                      />
                      <View style={styles.usernameCategoryCol}>
                        <Text style={styles.instaHeaderUsername}>
                          {userData.username}
                        </Text>
                        <Text style={styles.instaHeaderCategory}>
                          {post.category}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <TouchableWithoutFeedback
                    onPress={() => handleDoubleTap(post.id)}>
                    <View style={styles.imageWrapper}>
                      <Image
                        source={{ uri: post.image }}
                        style={styles.instaPostImage}
                      />
                    </View>
                  </TouchableWithoutFeedback>

                  <View style={styles.instaActionBar}>
                    <View style={styles.actionLeftGroup}>
                      <TouchableOpacity
                        onPress={() => handleLikeToggle(post.id)}
                        style={styles.iconPadding}>
                        <Heart
                          size={24}
                          color={post.isLiked ? '#FF3B30' : '#111111'}
                          fill={post.isLiked ? '#FF3B30' : 'none'}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => handleOpenComments(post)}
                        style={styles.iconPadding}>
                        <MessageCircle size={24} color="#111111" />
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity style={styles.iconPadding}>
                      <Bookmark size={24} color="#111111" />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.instaEngagementStatsArea}>
                    <Text style={styles.likesCountText}>
                      {post.likes.toLocaleString()} likes
                    </Text>

                    <View style={styles.captionStackRow}>
                      <Text style={styles.captionBody}>
                        <Text style={styles.captionUsernameBold}>
                          {userData.username}{' '}
                        </Text>
                        {post.description}
                      </Text>
                    </View>

                    <TouchableOpacity onPress={() => handleOpenComments(post)}>
                      <Text style={styles.viewCommentsSubtitle}>
                        View all {post.comments ? post.comments.length : 0}{' '}
                        comments
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>
          </SafeAreaView>
        </View>
      )}

      {/* Safety Guard: ActivePost MUST be valid for comments to render */}
      {commentPanelVisible && activePost && (
        <CommentsPanel
          isVisible={commentPanelVisible}
          post={activePost}
          onClose={() => setCommentPanelVisible(false)}
          setPosts={setCanvases}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  headerIconContainer: { padding: 6 },
  headerUsername: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700',
    color: '#111111',
    textAlign: 'center',
    marginHorizontal: 8,
  },
  headerRightActions: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  megaphoneIcon: { marginLeft: 8 },

  scrollContent: { paddingBottom: 40 },

  profileMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    justifyContent: 'space-between',
  },
  avatarGradientRing: {
    padding: 3,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#323499',
  },
  profileAvatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#F2F2F7',
  },
  statsLayoutContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    marginLeft: 10,
  },
  statItemCell: {
    alignItems: 'center'
  },
  statValueText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111111'
  },
  statLabelText: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2
  },

  bioWrapperContainer: {
    paddingHorizontal: 20,
    marginTop: 16
  },
  nameBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  userRealNameText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111'
  },
  badgeFrame: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6
  },
  lecturerBadge: {
    backgroundColor: '#E2F1FF'
  },
  studentBadge: {
    backgroundColor: '#E8F5E9'
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#333333'
  },
  userBioParagraphText: {
    fontSize: 14,
    color: '#2C2C2E',
    lineHeight: 19,
    marginBottom: 8,
  },
  departmentLabelText: {
    fontSize: 13,
    color: '#007AFF',
    fontWeight: '600',
    marginBottom: 12,
  },
  mutualFollowersText: {
    fontSize: 12,
    color: '#8E8E93',
    lineHeight: 16
  },
  boldText: {
    fontWeight: '700',
    color: '#111111'
  },

  actionsButtonRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
    gap: 10,
  },
  primaryActionBtn: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  followBtnBg: {
    backgroundColor: '#323499'
  },
  unfollowBtnBg: {
    backgroundColor: '#F2F2F7'
  },
  primaryActionBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF'
  },
  unfollowBtnText: {
    color: '#111111'
  },

  secondaryActionBtn: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryActionBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111111'
  },

  dividerLine: {
    height: 1,
    backgroundColor: '#F2F2F7',
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 2,
  },

  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
    paddingTop: 4,
  },
  gridItemTouch: {
    width: COLUMN_SIZE,
    height: COLUMN_SIZE,
  },
  gridImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  emptyCanvasesContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingVertical: 10,
    marginBottom: 100
  },
  emptyCanvasesImage: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    marginBottom: 16,
  },
  emptyCanvasesTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111111',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyCanvasesSubtitle: {
    fontSize: 13,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 40,
  },

  feedAbsoluteContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    backgroundColor: '#FFFFFF',
    zIndex: 999,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
  },
  feedModalHeaderTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111111',
    flex: 1,
  },
  modalHeaderCloseBtn: {
    padding: 4,
  },

  instaPostCard: { marginBottom: 24 },
  instaPostHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  headerMetadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  instaHeaderAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E5E5EA',
  },
  usernameCategoryCol: {
    marginLeft: 10,
    flex: 1
  },
  instaHeaderUsername: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111111'
  },
  instaHeaderCategory: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 1
  },

  imageWrapper: {
    width: '100%',
    height: width,
    backgroundColor: '#F2F2F7'
  },
  instaPostImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },

  instaActionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  actionLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  iconPadding: { padding: 8 },

  instaEngagementStatsArea: { paddingHorizontal: 16 },
  likesCountText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  captionStackRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 4
  },
  captionUsernameBold: {
    fontWeight: '700',
    color: '#111111',
    fontSize: 14
  },
  captionBody: {
    fontSize: 13,
    color: '#111111',
    lineHeight: 18,
    flex: 1
  },
  viewCommentsSubtitle: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 4
  },
});
