import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Compass, ChevronLeft, X } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const FILTERS = [
  'All',
  'Lecturers',
  'Students',
  'Publishing Studies',
  'Textiles Design',
  'Metals Production Design',
  'Communication Design',
  'Fashion Design',
  'Ceramic Technology',
];

const USERS_DATABASE = [
  {
    id: '1',
    name: 'Prof. Emmanuel Kwame Asante',
    username: 'asante.ek',
    department: 'Publishing Studies',
    userType: 'Lecturer',
    bio: 'Professor of Publishing Studies with over 18 years of experience in academic publishing, digital media, and editorial management. Passionate about mentoring future publishing professionals.',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150',
  },
  {
    id: '2',
    name: 'Michael Boateng',
    username: 'mike.boateng',
    department: 'Communication Design',
    userType: 'Student',
    bio: 'Level 300 Communication Design student with a passion for branding, UI/UX design, and digital illustration. Always exploring creative ways to solve visual communication problems.',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150',
  },
  {
    id: '3',
    name: 'Doc. Abena Pokuaa Mensah',
    username: 'abena.mensah',
    department: 'Communication Design',
    userType: 'Lecturer',
    bio: 'Senior lecturer specializing in visual communication, typography, and design thinking. Dedicated to nurturing innovative designers through practical learning and research.',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150',
  },
  {
    id: '4',
    name: 'Amina Osei',
    username: 'amina.osei',
    department: 'Fashion Design',
    userType: 'Student',
    bio: 'Fashion Design student focused on sustainable fashion, garment construction, and African-inspired contemporary wear. Loves experimenting with bold colors and fabrics.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
  },
  {
    id: '5',
    name: 'Prof. Kofi Opoku Ware',
    username: 'opoku.ware',
    department: 'Textiles Design',
    userType: 'Lecturer',
    bio: 'Professor of Textiles Design with expertise in fabric innovation, textile technology, and indigenous textile heritage. Committed to preserving traditional craftsmanship through modern design.',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150',
  },
  {
    id: '6',
    name: 'Kwame Mensah Jnr',
    username: 'kwame.jnr',
    department: 'Metals Production Design',
    userType: 'Student',
    bio: 'Metals Production Design student interested in jewelry making, industrial metal fabrication, and 3D product visualization. Enjoys combining traditional craftsmanship with modern technology.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
  },
];

export default function SearchUsersScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [recentSearches, setRecentSearches] = useState([]);

  const handleDiscoverPress = () => {
    navigation.navigate('AppNavigation', { screen: 'Canvas' });
  };

  const handleSelectUser = (user) => {
    // Add to recent search tracking ledger without duplication
    if (!recentSearches.some((item) => item.id === user.id)) {
      setRecentSearches([user, ...recentSearches]);
    }

    navigation.navigate('ArtisteProfile', { userId: user.id, userData: user });
  };

  const removeRecentSearch = (id) => {
    setRecentSearches(recentSearches.filter((user) => user.id !== id));
  };

  const clearAllRecent = () => {
    setRecentSearches([]);
  };

  const filteredUsers = USERS_DATABASE.filter((user) => {
    const query = searchQuery.toLowerCase().trim();

    const matchesQuery =
      user.name.toLowerCase().includes(query) ||
      user.username.toLowerCase().includes(query) ||
      user.department.toLowerCase().includes(query) ||
      user.userType.toLowerCase().includes(query);

    let matchesFilter = true;
    if (activeFilter === 'Lecturers') {
      matchesFilter = user.userType === 'Lecturer';
    } else if (activeFilter === 'Students') {
      matchesFilter = user.userType === 'Student';
    } else if (activeFilter !== 'All') {
      matchesFilter = user.department === activeFilter;
    }

    return matchesQuery && matchesFilter;
  });

  const isSearching = searchQuery.trim().length > 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header Row Layout */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#111111" />
        </TouchableOpacity>

        <View style={styles.searchBarContainer}>
          <Search size={18} color="#8E8E93" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search name, username, role, dept..."
            placeholderTextColor="#8E8E93"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
          />
          {isSearching && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearTextIcon}>
              <X size={16} color="#8E8E93" />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={handleDiscoverPress}>
          <Compass size={24} color="#111111" />
        </TouchableOpacity>
      </View>

      {/* Categories Horizontal Selector Tabs */}
      <View style={styles.tabsContainerBorder}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsHorizontalScroll}>
          {FILTERS.map((filterItem) => {
            const isSelected = activeFilter === filterItem;
            return (
              <TouchableOpacity
                key={filterItem}
                onPress={() => setActiveFilter(filterItem)}
                style={[
                  styles.tabItemNode,
                  isSelected && styles.tabItemActiveNode,
                ]}>
                <Text
                  style={[
                    styles.tabItemText,
                    isSelected && styles.tabItemActiveText,
                  ]}>
                  {filterItem}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Main Core Feed View */}
      {!isSearching ? (
        <View style={styles.flexibleContentArea}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitleText}>Recent Searches</Text>
            {recentSearches.length > 0 && (
              <TouchableOpacity onPress={clearAllRecent}>
                <Text style={styles.clearAllButtonText}>Clear All</Text>
              </TouchableOpacity>
            )}
          </View>

          {recentSearches.length === 0 ? (
            <View style={styles.emptyStateContainer}>
              <Image
                source={require('../../../assets/noComment.png')}
                style={styles.emptyStateImage}
              />
              <Text style={styles.emptyTitleText}>No recent searches</Text>
              <Text style={styles.emptySubTitleText}>
                Try looking up creattive minds across your faculty fields.
              </Text>
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {recentSearches.map((user) => (
                <TouchableOpacity
                  key={user.id}
                  style={styles.userListItemCard}
                  onPress={() => handleSelectUser(user)}>
                  <Image
                    source={{ uri: user.avatar }}
                    style={styles.userAvatarSquareImage}
                  />
                  <View style={styles.userMetaLabelStack}>
                    <View style={styles.nameTypeRow}>
                      <Text style={styles.userNameText}>{user.name}</Text>
                      <View
                        style={[
                          styles.badgeFrame,
                          user.userType === 'Lecturer'
                            ? styles.lecturerBadge
                            : styles.studentBadge,
                        ]}>
                        <Text style={styles.badgeText}>{user.userType}</Text>
                      </View>
                    </View>
                    <Text style={styles.userSubheadHandleText}>
                      @{user.username} • {user.department}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => removeRecentSearch(user.id)}
                    style={styles.removeRecentItemAction}>
                    <X size={16} color="#8E8E93" />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>
      ) : (
        <View style={styles.flexibleContentArea}>
          {filteredUsers.length === 0 ? (
            <View style={styles.emptyStateContainer}>
              <Image
                source={require('../../../assets/noRelatedSearch.png')}
                style={styles.emptySearchStateImage}
              />
              <Text style={styles.emptyTitleText}>No matching users found</Text>
              <Text style={styles.emptySubTitleText}>
                We couldn't find anyone matching "{searchQuery}" under this
                specific filter group.
              </Text>
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {filteredUsers.map((user) => (
                <TouchableOpacity
                  key={user.id}
                  style={styles.userListItemCard}
                  onPress={() => handleSelectUser(user)}>
                  <Image
                    source={{ uri: user.avatar }}
                    style={styles.userAvatarSquareImage}
                  />
                  <View style={styles.userMetaLabelStack}>
                    <View style={styles.nameTypeRow}>
                      <Text style={styles.userNameText}>{user.name}</Text>
                      <View
                        style={[
                          styles.badgeFrame,
                          user.userType === 'Lecturer'
                            ? styles.lecturerBadge
                            : styles.studentBadge,
                        ]}>
                        <Text style={styles.badgeText}>{user.userType}</Text>
                      </View>
                    </View>
                    <Text style={styles.userSubheadHandleText}>
                      @{user.username} • {user.department}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  iconButton: { padding: 6 },
  searchBarContainer: {
    flex: 1,
    height: 40,
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginHorizontal: 8,
  },
  searchIcon: { marginRight: 6 },
  searchInput: {
    flex: 1,
    color: '#111111',
    fontSize: 14,
    fontWeight: '500',
    padding: 0,
  },
  clearTextIcon: { padding: 4 },

  tabsContainerBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  tabsHorizontalScroll: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tabItemNode: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    marginHorizontal: 4,
  },
  tabItemActiveNode: {
    backgroundColor: '#111111',
  },
  tabItemText: {
    color: '#666666',
    fontSize: 13,
    fontWeight: '600',
  },
  tabItemActiveText: {
    color: '#FFFFFF',
  },

  flexibleContentArea: { flex: 1, backgroundColor: '#FFFFFF' },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  sectionTitleText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111111',
  },
  clearAllButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF3B30',
  },

  userListItemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  userAvatarSquareImage: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#E5E5EA',
  },
  userMetaLabelStack: {
    flex: 1,
    marginLeft: 12,
    paddingRight: 8,
  },
  nameTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  userNameText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111111',
  },
  badgeFrame: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  lecturerBadge: {
    backgroundColor: '#E2F1FF',
  },
  studentBadge: {
    backgroundColor: '#E8F5E9',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#333333',
  },
  userSubheadHandleText: {
    fontSize: 13,
    color: '#666666',
    marginTop: 2,
  },
  removeRecentItemAction: { padding: 6 },

  emptyStateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingVertical: 80,
    marginBottom: 100,
  },
  emptyStateImage: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    marginBottom: 16,
  },
  emptySearchStateImage: {
    width: 300,
    height: 200,
    resizeMode: 'contain',
  },
  emptyTitleText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111111',
    marginBottom: 6,
    textAlign: 'center',
  },
  emptySubTitleText: {
    fontSize: 13,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 30,
  },
});
