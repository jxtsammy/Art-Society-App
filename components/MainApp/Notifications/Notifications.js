import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, User, Heart } from 'lucide-react-native';

const NOTIFICATION_DATA = [
  {
    id: 'n1',
    section: 'Today',
    type: 'mention',
    username: 'itsjanirebro',
    content: 'mentioned you in a comment: @val.bark',
    time: '18m',
    postImage:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=150',
  },
  {
    id: 'n2',
    section: 'This week',
    type: 'mention',
    username: 'itsjanirebro',
    content: 'mentioned you in a comment: @val.bark',
    time: '2d',
    postImage:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=150',
  },
  {
    id: 'n3',
    section: 'This week',
    type: 'mention',
    username: 'itsjanirebro',
    content: 'mentioned you in a comment: @val.bark',
    time: '2d',
    postImage:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
  },
  {
    id: 'n4',
    section: 'This week',
    type: 'suggestion',
    username: 'afn_design',
    content: 'someone you might know, is on Instagram.',
    time: '2d',
    isFollowing: false,
  },
  {
    id: 'n5',
    section: 'This week',
    type: 'like_multiple',
    users: ['by.sign', 'alpha_dog_2020'],
    content: 'liked your photo.',
    time: '5d',
    postImage:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=150',
  },
  {
    id: 'n6',
    section: 'This week',
    type: 'like_multiple',
    users: ['by.sign', 'camillataylor', 'others'],
    content: 'liked your post.',
    time: '5d',
    postImage:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=150',
  },
  {
    id: 'n7',
    section: 'This week',
    type: 'like_multiple',
    users: ['by.sign', 'davidbarahonaux', 'others'],
    content: 'liked your post.',
    time: '5d',
    postImage:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
  },
];

export default function NotificationScreen({ navigation }) {
  const [notifications, setNotifications] = useState(NOTIFICATION_DATA);

  const toggleFollow = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFollowing: !item.isFollowing } : item
      )
    );
  };

  // Group notifications manually by sections to match design
  const sections = [];
  notifications.forEach((item) => {
    let currentSection = sections.find((s) => s.title === item.section);
    if (!currentSection) {
      currentSection = { title: item.section, data: [] };
      sections.push(currentSection);
    }
    currentSection.data.push(item);
  });

  const renderNotificationItem = (item) => {
    return (
      <View style={styles.notificationRow} key={item.id}>
        <View style={styles.avatarFallback}>
          <User size={18} color="#8E8E93" />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.bodyText}>
            {item.type === 'like_multiple' ? (
              <>
                <Text style={styles.boldText}>{item.users[0]}</Text>,{' '}
                <Text style={styles.boldText}>{item.users[1]}</Text>{' '}
                {item.users[2] && `and ${item.users[2]} `}
              </>
            ) : (
              <Text style={styles.boldText}>{item.username} </Text>
            )}
            {item.content} <Text style={styles.timeText}>{item.time}</Text>
          </Text>

          {item.type === 'mention' && (
            <View style={styles.mentionActionsRow}>
              <Heart size={12} color="#8E8E93" style={styles.actionIcon} />
              <TouchableOpacity>
                <Text style={styles.actionText}>Reply</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {item.type === 'suggestion' ? (
          <TouchableOpacity
            onPress={() => toggleFollow(item.id)}
            style={[
              styles.followButton,
              item.isFollowing && styles.followingButton,
            ]}>
            <Text
              style={[
                styles.followButtonText,
                item.isFollowing && styles.followingButtonText,
              ]}>
              {item.isFollowing ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>
        ) : (
          item.postImage && (
            <Image
              source={{ uri: item.postImage }}
              style={styles.postThumbnail}
            />
          )
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header Bar Area */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {/* Conditional Layout Render: Content list vs Empty view container */}
      {notifications.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image
            source={require('../../../assets/noNotifications.png')}
            style={styles.emptyImage}
          />
          <Text style={styles.emptyTitleText}>No Notifications Yet</Text>
          <Text style={styles.emptySubTitleText}>
            When people like, comment, or follow you, you'll see them here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={sections}
          keyExtractor={(item) => item.title}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View>
              <Text style={styles.sectionHeader}>{item.title}</Text>
              {item.data.map((notif) => renderNotificationItem(notif))}
            </View>
          )}
        />
      )}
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
    paddingHorizontal: 8,
  },
  headerTitle: {
    padding: 10,
    fontSize: 26,
     fontWeight: '800',
     color: '#111111'
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
  avatarFallback: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: { flex: 1, marginRight: 16 },
  bodyText: { fontSize: 14, color: '#111111', lineHeight: 18 },
  boldText: { fontWeight: '700' },
  timeText: { color: '#8E8E93', marginLeft: 4 },
  mentionActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  actionIcon: { marginRight: 12 },
  actionText: { fontSize: 13, color: '#8E8E93', fontWeight: '600' },
  postThumbnail: {
    width: 44,
    height: 44,
    borderRadius: 4,
    resizeMode: 'cover',
  },
  followButton: {
    backgroundColor: '#0095F6',
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 4,
    minWidth: 96,
    alignItems: 'center',
  },
  followingButton: {
    backgroundColor: '#EFEFEF',
    borderWidth: 0,
  },
  followButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  followingButtonText: {
    color: '#111111',
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 80,
  },
  emptyImage: {
    width: 250,
    height: 330,
    marginBottom: 16,
    opacity: 0.8,
  },
  emptyTitleText: {
    fontSize: 18,
    color: '#111111',
    fontWeight: '700',
    marginBottom: 6,
  },
  emptySubTitleText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 40
  },
});
