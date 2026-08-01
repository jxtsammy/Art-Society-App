import React, { useState, useEffect } from 'react';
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
import api from '../../../api/config';
import { getUser } from '../../../api/tokenStorage';

const { width } = Dimensions.get('window');

export default function HomeScreen({navigation}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [isCommentsVisible, setIsCommentsVisible] = useState(false);

  const animatedScales = React.useRef({}).current;
  const lastTap = React.useRef({}).current;

  const fetchPosts = async () => {
    try {
      const response = await api.get('/posts');
      const mapped = response.data.posts.map((p) => ({
        id: p.id,
        userId: p.user.id,
        username: p.user.username,
        postImage: p.mediaUrl,
        caption: p.caption || '',
        likesCount: p.likeCount,
        commentsCount: p.commentCount,
        isLiked: p.isLikedByMe,
        isFollowing: false,
      }));
      setPosts(mapped);
    } catch (error) {
      console.error('Failed to load posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      const user = await getUser();
      if (user) setCurrentUserId(user.id);
      fetchPosts();
    })();
  }, []);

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

  const toggleLike = async (postId, forceLike = false) => {
    const targetPost = posts.find((p) => p.id === postId);
    if (!targetPost) return;
    const willLike = forceLike ? true : !targetPost.isLiked;

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            isLiked: willLike,
            likesCount: willLike ? p.likesCount + (p.isLiked ? 0 : 1) : Math.max(0, p.likesCount - (p.isLiked ? 1 : 0)),
          };
        }
        return p;
      })
    );

    try {
      if (willLike) {
        await api.post(`/posts/${postId}/like`);
      } else {
        await api.delete(`/posts/${postId}/like`);
      }
    } catch (error) {
      console.error('Failed to toggle like:', error);
      fetchPosts();
    }
  };

  const toggleFollow = async (postId, userId) => {
    const targetPost = posts.find((p) => p.id === postId);
    if (!targetPost) return;
    const willFollow = !targetPost.isFollowing;

    setPosts((prev) =>
      prev.map((p) =>
        p.userId === userId ? { ...p, isFollowing: willFollow } : p
      )
    );

    try {
      if (willFollow) {
        await api.post(`/users/${userId}/follow`);
      } else {
        await api.delete(`/users/${userId}/follow`);
      }
    } catch (error) {
      console.error('Failed to toggle follow:', error);
      fetchPosts();
    }
  };

  const handleShare = (username) => {
    Alert.alert('Share', `Post by ${username} shared successfully!`);
  };

  const handleCommentAdded = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p
      )
    );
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

      {!loading && posts.length === 0 ? (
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
          onRefresh={fetchPosts}
          refreshing={loading}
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

                  {item.userId !== currentUserId && (
                    <TouchableOpacity
                      onPress={() => toggleFollow(item.id, item.userId)}
                      style={styles.followButton}>
                      <Text
                        style={[
                          styles.followText,
                          item.isFollowing && styles.followingText,
                        ]}>
                        {item.isFollowing ? 'Following' : 'Follow'}
                      </Text>
                    </TouchableOpacity>
                  )}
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
                        { transform: [{ scale: animatedScales[item.id] }]},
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
                      {item.username}{' '}
                    </Text>
                    {item.caption}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedPostId(item.id);
                      setIsCommentsVisible(true);
                    }}>
                    <Text style={styles.commentsLink}>
                      {item.commentsCount > 0
                        ? `View all ${item.commentsCount} comments`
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

      <CommentsPanel
        isVisible={isCommentsVisible}
        onClose={() => {
          setIsCommentsVisible(false);
          setSelectedPostId(null);
        }}
        post={activePost}
        onCommentAdded={handleCommentAdded}
      />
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
