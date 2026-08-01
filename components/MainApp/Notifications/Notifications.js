import React, { useState, useEffect } from 'react';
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
import { User } from 'lucide-react-native';
import api from '../../../api/config';

const describeNotification = (item) => {
  const username = item.fromUser?.username || 'Someone';
  switch (item.type) {
    case 'like':
      return `${username} liked your post.`;
    case 'comment':
      return `${username} commented on your post.`;
    case 'follow':
      return `${username} started following you.`;
    default:
      return `${username} interacted with your post.`;
  }
};

const formatTimeAgo = (dateString) => {
  const now = new Date();
  const then = new Date(dateString);
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'now';
  if (diffMins < 60) return `${diffMins}m`;
  if (diffHours < 24) return `${diffHours}h`;
  return `${diffDays}d`;
};

export default function NotificationScreen({ navigation }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/notifications');
      setNotifications(response.data);
    } catch (error) {
      console.error('Failed to load notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const renderNotificationItem = ({ item }) => {
    return (
      <View style={[styles.notificationRow, !item.read && styles.unreadRow]}>
        <View style={styles.avatarFallback}>
          <User size={18} color="#8E8E93" />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.bodyText}>
            {describeNotification(item)}{' '}
            <Text style={styles.timeText}>{formatTimeAgo(item.createdAt)}</Text>
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {!loading && notifications.length === 0 ? (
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
          data={notifications}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={renderNotificationItem}
          onRefresh={fetchNotifications}
          refreshing={loading}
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
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
  unreadRow: {
    backgroundColor: '#F5F6FF',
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
  timeText: { color: '#8E8E93', marginLeft: 4 },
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
