import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
  PanResponder,
} from 'react-native';
import { Send, X, User } from 'lucide-react-native';
import api from '../../../api/config';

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

export default function CommentsPanel({ isVisible, onClose, post, onCommentAdded }) {
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const translateY = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isVisible) {
      translateY.setValue(0);
    }
  }, [isVisible]);

  const fetchComments = async () => {
    if (!post) return;
    setLoading(true);
    try {
      const response = await api.get(`/posts/${post.id}/comments`);
      setComments(response.data);
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isVisible && post) {
      fetchComments();
    }
  }, [isVisible, post]);

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => gestureState.dy > 5,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > 120) {
          Animated.timing(translateY, {
            toValue: 800,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            onClose();
          });
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            tension: 40,
          }).start();
        }
      },
    })
  ).current;

  const handleSendComment = async () => {
    if (!commentInput.trim() || !post || sending) return;

    const text = commentInput.trim();
    setCommentInput('');
    setSending(true);

    try {
      const response = await api.post(`/posts/${post.id}/comments`, { text });
      setComments((prev) => [response.data, ...prev]);
      if (onCommentAdded) onCommentAdded(post.id);
    } catch (error) {
      console.error('Failed to send comment:', error);
    } finally {
      setSending(false);
    }
  };

  if (!post) return null;

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <Animated.View
          style={[
            styles.panelContainer,
            { transform: [{ translateY }] }
          ]}>

          <View style={styles.panelHeader} {...panResponder.panHandlers}>
            <View style={styles.grabberLine} />
            <Text style={styles.headerTitle}>Comments</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeAction}>
              <X size={20} color="#111111" />
            </TouchableOpacity>
          </View>

          {!loading && comments.length === 0 ? (
            <View style={styles.emptyCommentsBox}>
              <Image
                source={require('../../../assets/noPosts.png')}
                style={styles.emptyStateImage}
              />
              <Text style={styles.emptyStateText}>No comments yet</Text>
              <Text style={styles.emptyStateSubtext}>
                Start the conversation.
              </Text>
            </View>
          ) : (
            <FlatList
              data={comments}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listPadding}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <View style={styles.commentContainer}>
                  <View style={styles.commentMainRow}>
                    <View style={styles.avatarFallback}>
                      <User size={16} color="#8E8E93" />
                    </View>
                    <View style={styles.commentContentBlock}>
                      <Text style={styles.commentBodyText}>
                        <Text style={styles.commentUser}>{item.user.username} </Text>
                        <Text style={styles.timeStamp}>{formatTimeAgo(item.createdAt)}</Text>
                      </Text>
                      <Text style={styles.actualText}>{item.text}</Text>
                    </View>
                  </View>
                </View>
              )}
            />
          )}

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 44 : 0}>
            <View style={styles.inputContainerRow}>
              <View style={styles.inputAvatarFallback}>
                <User size={14} color="#8E8E93" />
              </View>
              <TextInput
                style={styles.textInputBox}
                placeholder="Add a comment..."
                placeholderTextColor="#A0A0A0"
                value={commentInput}
                onChangeText={setCommentInput}
                multiline
                editable={!sending}
              />
              <TouchableOpacity
                onPress={handleSendComment}
                style={styles.sendButtonCircle}
                disabled={sending}>
                <Send size={16} color="#FFFFFF" fill="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.0)',
    justifyContent: 'flex-end',
  },
  panelContainer: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  panelHeader: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderColor: '#F2F2F7',
    position: 'relative',
  },
  grabberLine: {
    width: 36,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#E5E5EA',
    position: 'absolute',
    top: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111'
  },
  closeAction: {
    position: 'absolute',
    right: 16,
    top: 16
  },
  listPadding: {
    paddingBottom: 30
  },
  commentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#F9F9F9',
  },
  commentMainRow: { flexDirection: 'row', alignItems: 'flex-start' },
  avatarFallback: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  commentContentBlock: {
    flex: 1
  },
  commentBodyText: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 2
  },
  commentUser: {
    fontWeight: '700',
    color: '#111111'
  },
  timeStamp: {
    fontSize: 12,
    color: '#8E8E93'
  },
  actualText: {
    fontSize: 14,
    color: '#111111',
    lineHeight: 18
  },
  inputContainerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#F2F2F7',
    backgroundColor: '#FFFFFF',
  },
  inputAvatarFallback: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textInputBox: {
    flex: 1,
    minHeight: 40,
    maxHeight: 90,
    fontSize: 14,
    color: '#111111',
    paddingRight: 12,
  },
  sendButtonCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyCommentsBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateImage: {
    width: 300,
    height: 200,
    marginBottom: 12,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#8E8E93',
  },
});
