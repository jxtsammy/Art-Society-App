import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, User, Plus } from 'lucide-react-native';
import api from '../../../api/config';
import { getUser } from '../../../api/tokenStorage';

const { width } = Dimensions.get('window');

const DEPARTMENTS = [
  'All',
  'Publishing Studies',
  'Textiles Design',
  'Metals Production Design',
  'Communication Design',
  'Fashion Design',
  'Ceramic Technology',
];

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

export default function AnnouncementScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('All');
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLecturer, setIsLecturer] = useState(false);

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const params = activeTab !== 'All' ? `?department=${encodeURIComponent(activeTab)}` : '';
      const response = await api.get(`/announcements${params}`);
      setAnnouncements(response.data.announcements);
    } catch (error) {
      console.error('Failed to load announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      const user = await getUser();
      if (user && user.userType === 'Lecturer') {
        setIsLecturer(true);
      }
    })();
  }, []);

  useEffect(() => {
    fetchAnnouncements();
  }, [activeTab]);

  const handleNotificationPress = () => {
    navigation.navigate('MainTabs', {
      screen: 'Notifications',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.headerWrapper}>
        <View style={styles.topBarActionsRow}>
          <View style={styles.headerLeftSection}>
            <Image
              source={require('../../../assets/CollegeLogo.png')}
              style={styles.headerUserAvatar}
            />
            <Text style={styles.screenHeadingTitle}>Announcements</Text>
          </View>

          <View style={styles.headerRightSection}>
            {isLecturer && (
              <TouchableOpacity
                style={styles.createTapTarget}
                onPress={() => navigation.navigate('CreateAnnouncement')}>
                <Plus size={24} color="#111111" />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={styles.notificationTapTarget}
              onPress={handleNotificationPress}>
              <Bell size={24} color="#111111" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tabsContainerBorder}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsHorizontalScroll}>
            {DEPARTMENTS.map((dept) => {
              const isSelected = activeTab === dept;
              return (
                <TouchableOpacity
                  key={dept}
                  onPress={() => setActiveTab(dept)}
                  style={[
                    styles.tabItemNode,
                    isSelected && styles.tabItemActiveNode,
                  ]}>
                  <Text
                    style={[
                      styles.tabItemText,
                      isSelected && styles.tabItemActiveText,
                    ]}>
                    {dept}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      {!loading && announcements.length === 0 ? (
        <ScrollView
          contentContainerStyle={styles.emptyContainer}
          showsVerticalScrollIndicator={false}>
          <Image
            source={require('../../../assets/noAnnouncement.png')}
            style={styles.emptyStateImage}
          />
          <Text style={styles.emptyTitleText}>No Announcements</Text>
          <Text style={styles.emptySubTitleText}>
            There are currently no updates or notices posts available.
          </Text>
        </ScrollView>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.streamScrollContent}>
          {announcements.map((post) => (
            <View key={post.id} style={styles.announcementPostCellCard}>
              <View style={styles.postCardFlexLayoutRow}>
                <View style={styles.authorAvatarCircleFallback}>
                  <User size={22} color="#666666" />
                </View>

                <View style={styles.postBodyContentFlexibleContainer}>
                  <View style={styles.metaInformationHeaderBlock}>
                    <View style={styles.lecturerMetaStack}>
                      <Text style={styles.lecturerNameText} numberOfLines={1}>
                        {post.author.username}
                      </Text>
                      <Text style={styles.departmentSubtitleLabelText}>
                        {post.department}
                      </Text>
                    </View>
                    <Text style={styles.timestampMetaText}>• {formatTimeAgo(post.createdAt)}</Text>
                  </View>

                  <Text style={styles.announcementParagraphBodyText}>
                    {post.content}
                  </Text>

                  {post.imageUrl && (
                    <View style={styles.attachmentContentFrameBorder}>
                      <Image
                        source={{ uri: post.imageUrl }}
                        style={styles.attachmentRenderedImage}
                      />
                    </View>
                  )}
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  headerWrapper: { backgroundColor: '#FFFFFF' },
  topBarActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerLeftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerUserAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
    marginRight: 10,
  },
  screenHeadingTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111111',
    letterSpacing: -0.3,
  },
  headerRightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  createTapTarget: { padding: 4, marginRight: 12 },
  notificationTapTarget: { padding: 4 },

  tabsContainerBorder: { borderBottomWidth: 1, borderBottomColor: '#F2F2F7' },
  tabsHorizontalScroll: { paddingHorizontal: 12, paddingVertical: 8 },
  tabItemNode: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    marginHorizontal: 4,
  },
  tabItemActiveNode: { backgroundColor: '#323499' },
  tabItemText: { color: '#666666', fontSize: 13, fontWeight: '600' },
  tabItemActiveText: { color: '#FFFFFF' },

  streamScrollContent: { paddingBottom: 24 },
  announcementPostCellCard: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  postCardFlexLayoutRow: { flexDirection: 'row', alignItems: 'flex-start' },
  authorAvatarCircleFallback: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  postBodyContentFlexibleContainer: { flex: 1 },
  metaInformationHeaderBlock: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  lecturerMetaStack: { flex: 1, paddingRight: 8 },
  lecturerNameText: { fontSize: 15, fontWeight: '700', color: '#111111' },
  departmentSubtitleLabelText: {
    fontSize: 13,
    color: '#666666',
    marginTop: 1,
    fontWeight: '500',
  },
  timestampMetaText: { fontSize: 13, color: '#8E8E93', fontWeight: '400' },
  announcementParagraphBodyText: {
    fontSize: 15,
    color: '#2C2C2E',
    lineHeight: 21,
    marginBottom: 10,
  },

  attachmentContentFrameBorder: {
    width: '100%',
    height: width * 0.5,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    marginTop: 4,
  },
  attachmentRenderedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  emptyContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingVertical: 40,
    marginBottom: 100
  },
  emptyStateImage: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    marginBottom: 5,
  },
  emptyTitleText: {
    fontSize: 20,
    fontWeight: 'bold',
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
});
