import React, { useState } from 'react';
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
import { Bell, User } from 'lucide-react-native';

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

const ANNOUNCEMENTS = [
  {
    id: '1',
    lecturer: 'Prof. Emmanuel Kwame Asante',
    department: 'Publishing Studies',
    time: '2m',
    content:
      'Please note that the mid-semester examination for PUB 352 has been rescheduled to Thursday at 8:00 AM in the New IT Pool. Ensure you arrive with your valid student ID cards.',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600',
  },
  {
    id: '2',
    lecturer: 'Doc. Abena Pokuaa Mensah',
    department: 'Communication Design',
    time: '45m',
    content:
      'The portfolio presentation briefs for COM 251 are now uploaded onto the department virtual portal. Critique sessions begin this Friday.',
    image: null,
  },
  {
    id: '3',
    lecturer: 'Prof. Kofi Opoku Ware',
    department: 'Textiles Design',
    time: '2h',
    content:
      'All final year exhibition proposals must be submitted to the laboratory coordinator before close of day tomorrow. No extensions will be granted.',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=600',
  },
  {
    id: '4',
    lecturer: 'Doc. Kwame Osei Tutu',
    department: 'Fashion Design',
    time: '5h',
    content:
      'The pattern drafting studio scheduled for this afternoon has been moved to the main workshop. Please bring all necessary design templates along.',
    image: null,
  },
];

export default function AnnouncementScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('All');

  const handleNotificationPress = () => {
    navigation.navigate('MainTabs', {
      screen: 'Notifications',
    });
  };

  const filteredAnnouncements = ANNOUNCEMENTS.filter(
    (item) => activeTab === 'All' || item.department === activeTab
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header Bar */}
      <View style={styles.headerWrapper}>
        <View style={styles.topBarActionsRow}>
          <View style={styles.headerLeftSection}>
            <Image
              source={require('../../../assets/CollegeLogo.png')}
              style={styles.headerUserAvatar}
            />
            <Text style={styles.screenHeadingTitle}>Announcements</Text>
          </View>

          <TouchableOpacity
            style={styles.notificationTapTarget}
            onPress={handleNotificationPress}>
            <Bell size={24} color="#111111" />
          </TouchableOpacity>
        </View>

        {/* Department Filter Tabs */}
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

      {/* Conditional Stream Content or Empty State */}
      {filteredAnnouncements.length === 0 ? (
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
          {filteredAnnouncements.map((post) => (
            <View key={post.id} style={styles.announcementPostCellCard}>
              <View style={styles.postCardFlexLayoutRow}>
                {/* Default User Profile Icon */}
                <View style={styles.authorAvatarCircleFallback}>
                  <User size={22} color="#666666" />
                </View>

                {/* Text Body right beside the profile image */}
                <View style={styles.postBodyContentFlexibleContainer}>
                  <View style={styles.metaInformationHeaderBlock}>
                    <View style={styles.lecturerMetaStack}>
                      <Text style={styles.lecturerNameText} numberOfLines={1}>
                        {post.lecturer}
                      </Text>
                      <Text style={styles.departmentSubtitleLabelText}>
                        {post.department}
                      </Text>
                    </View>
                    <Text style={styles.timestampMetaText}>• {post.time}</Text>
                  </View>

                  <Text style={styles.announcementParagraphBodyText}>
                    {post.content}
                  </Text>

                  {post.image && (
                    <View style={styles.attachmentContentFrameBorder}>
                      <Image
                        source={{ uri: post.image }}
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

  // Empty State Styles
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
