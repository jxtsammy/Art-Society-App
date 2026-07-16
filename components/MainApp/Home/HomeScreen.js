import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  Dimensions,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Heart,
  MessageSquare,
  Send,
  Bookmark,
  User,
  Users
} from 'lucide-react-native';
import CommentsPanel from './CommentsPanel';

const { width } = Dimensions.get('window');

const INITIAL_POSTS = [
  {
    id: 'post_1',
    username: 'fiverr',
    postImage:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600',
    caption: 'Banner Design for your post... #fiverr #pixels',
    likesCount: 124,
    isLiked: false,
    isFollowing: false,
    comments: [
      {
        id: 'c1',
        username: 'big_segz_',
        time: '5h',
        text: '👏👏👏 Only a woman that’s wishes to be kept',
        replies: [
          {
            id: 'r1',
            username: 'blackskinoyibo',
            time: '5h',
            text: '@big_segz_ exactement',
            isAuthor: true,
          },
        ],
      },
    ],
  },
  {
    id: 'post_2',
    username: 'creative_mind',
    postImage:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600',
    caption:
      'Exploring new geometric layout iterations today. #uiux #graphicdesign',
    likesCount: 89,
    isLiked: false,
    isFollowing: true,
    comments: [],
  },
];

export default function HomeScreen({navigation}) {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [isCommentsVisible, setIsCommentsVisible] = useState(false);

  const animatedScales = useRef({}).current;
  const lastTap = useRef({}).current;

  const handleDoubleTapLike = (postId) => {
    const now = Date.now();
    if (lastTap[postId] && now - lastTap[postId] < 300) {
      toggleLike(postId, true);

      if (!animatedScales[postId]) {
        animatedScales[postId] = new Animated.Value(0);
      }

      Animated.sequence([
        Animated.spring(animatedScales[postId], {
          toValue: 1,
          useNativeDriver: true,
          tension: 40,
        }),
        Animated.delay(500),
        Animated.timing(animatedScales[postId], {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      lastTap[postId] = now;
    }
  };

  const toggleLike = (postId, forceLike = false) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const nextLiked = forceLike ? true : !p.isLiked;
          return {
            ...p,
            isLiked: nextLiked,
            likesCount: nextLiked
              ? p.isLiked
                ? p.likesCount
                : p.likesCount + 1
              : !p.isLiked
              ? p.likesCount
              : p.likesCount - 1,
          };
        }
        return p;
      })
    );
  };

  const toggleFollow = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, isFollowing: !p.isFollowing } : p
      )
    );
  };

  const handleShare = (username) => {
    Alert.alert('Share', `Post by ${username} shared successfully!`);
  };

  const activePost = posts.find((p) => p.id === selectedPostId);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.screenHeader}>
        <Text style={styles.screenTitle}>Community</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('UserSearch')}
          style={styles.usersButton}
        >
          <Users size={24} color="#111111" />
        </TouchableOpacity>
      </View>

      {posts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image
            source={require('../../../assets/post.png')}
            style={styles.emptyImage}
          />
          <Text style={styles.emptyStateText}>No Canvas Posted</Text>
              <Text style={styles.emptyStateSubtext}>
                Share your Creativity.
              </Text>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            if (!animatedScales[item.id])
              animatedScales[item.id] = new Animated.Value(0);
            return (
              <View style={styles.postCard}>
                <View style={styles.postHeader}>
                  <View style={styles.rowCenter}>
                    <View style={styles.avatarFallback}>
                      <User size={16} color="#8E8E93" />
                    </View>
                    <Text style={styles.headerUsername}>{item.username}</Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => toggleFollow(item.id)}
                    style={styles.followButton}>
                    <Text
                      style={[
                        styles.followText,
                        item.isFollowing && styles.followingText,
                      ]}>
                      {item.isFollowing ? 'Following' : 'Follow'}
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableWithoutFeedback
                  onPress={() => handleDoubleTapLike(item.id)}>
                  <View style={styles.imageContainer}>
                    <Image
                      source={{ uri: item.postImage }}
                      style={styles.postMainImage}
                    />
                    <Animated.View
                      style={[
                        styles.heartOverlay,
                        { transform: [{ scale: animatedScales[item.id] }] },
                      ]}>
                      <Heart size={80} color="#FFFFFF" fill="#FFFFFF" />
                    </Animated.View>
                  </View>
                </TouchableWithoutFeedback>

                <View style={styles.actionRow}>
                  <View style={styles.leftActions}>
                    <TouchableOpacity
                      onPress={() => toggleLike(item.id)}
                      style={styles.actionButton}>
                      <Heart
                        size={26}
                        color={item.isLiked ? '#FF3B30' : '#111111'}
                        fill={item.isLiked ? '#FF3B30' : 'transparent'}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedPostId(item.id);
                        setIsCommentsVisible(true);
                      }}
                      style={styles.actionButton}>
                      <MessageSquare size={25} color="#111111" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleShare(item.username)}
                      style={styles.actionButton}>
                      <Send size={24} color="#111111" />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity>
                    <Bookmark size={25} color="#111111" />
                  </TouchableOpacity>
                </View>

                <View style={styles.contentPadding}>
                  <Text style={styles.likesText}>{item.likesCount} likes</Text>
                  <Text style={styles.captionText}>
                    <Text style={styles.boldText}>
                      {item.username.split('/')[0]}{' '}
                    </Text>
                    {item.caption}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedPostId(item.id);
                      setIsCommentsVisible(true);
                    }}>
                    <Text style={styles.commentsLink}>
                      {item.comments.length > 0
                        ? `View all ${item.comments.length} comments`
                        : 'View comments'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
          showsVerticalScrollIndicator={false}
        />
      )}

      {activePost && (
        <CommentsPanel
          isVisible={isCommentsVisible}
          onClose={() => {
            setIsCommentsVisible(false);
            setSelectedPostId(null);
          }}
          post={activePost}
          setPosts={setPosts}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  postCard: { marginBottom: 16, backgroundColor: '#FFFFFF' },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  screenHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingVertical: 12,
  backgroundColor: '#FFFFFF',
},

screenTitle: {
  fontSize: 26,
  fontWeight: 'bold',
  color: '#000',
},

usersButton: {
  width: 40,
  height: 40,
  borderRadius: 20,
  justifyContent: 'center',
  alignItems: 'center',
},
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  avatarFallback: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerUsername: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 10,
    color: '#111111',
  },
  followButton: { paddingVertical: 6, paddingHorizontal: 12 },
  followText: { fontSize: 14, fontWeight: '700', color: '#0095F6' },
  followingText: { color: '#8E8E93', fontWeight: '600' },
  imageContainer: { width: width, height: width, position: 'relative' },
  postMainImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  heartOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  leftActions: { flexDirection: 'row', alignItems: 'center' },
  actionButton: { marginRight: 18 },
  contentPadding: { paddingHorizontal: 14 },
  likesText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111111',
    marginBottom: 4,
  },
  captionText: {
    fontSize: 14,
    color: '#111111',
    lineHeight: 19,
    marginBottom: 4,
  },
  boldText: { fontWeight: 'bold' },
  commentsLink: { fontSize: 14, color: '#666666', marginTop: 4 },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyImage: {
    width: 350,
    height: 200,
    marginBottom: 16
  },
   emptyStateText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111111',
    marginBottom: 4,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#8E8E93'
  },
});
