import React, { useState, useRef, useEffect } from 'react';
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
import { Send, CornerDownRight, X, User } from 'lucide-react-native';

export default function CommentsPanel({ isVisible, onClose, post, setPosts }) {
  const [commentInput, setCommentInput] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);

  // 1. Animated value for vertical positioning
  const translateY = useRef(new Animated.Value(0)).current;

  // Reset vertical position when modal is opened
  useEffect(() => {
    if (isVisible) {
      translateY.setValue(0);
    }
  }, [isVisible]);

  // 2. Configure the drag-down gesture
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Only track vertical downward movements
        return gestureState.dy > 5;
      },
      onPanResponderMove: (_, gestureState) => {
        // Only allow dragging downward (positive Y values)
        if (gestureState.dy > 0) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        // If dragged down past the 120px threshold, slide out and close
        if (gestureState.dy > 120) {
          Animated.timing(translateY, {
            toValue: 800, // Slide off-screen
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            onClose();
          });
        } else {
          // Otherwise, bounce back up to the top
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            tension: 40,
          }).start();
        }
      },
    })
  ).current;

  const handleSendComment = () => {
    if (!commentInput.trim()) return;

    const targetCommentInput = commentInput;
    const targetReplyState = replyingTo;

    setCommentInput('');
    setReplyingTo(null);

    setPosts((prevPosts) =>
      prevPosts.map((p) => {
        if (p.id === post.id) {
          if (targetReplyState) {
            const updatedComments = p.comments.map((c) => {
              if (c.id === targetReplyState.id) {
                return {
                  ...c,
                  replies: [
                    ...c.replies,
                    {
                      id: `reply_${Date.now()}`,
                      username: 'ssallo',
                      time: '1s',
                      text: `@${targetReplyState.username} ${targetCommentInput}`,
                      isAuthor: true,
                    },
                  ],
                };
              }
              return c;
            });
            return { ...p, comments: updatedComments };
          } else {
            const newComment = {
              id: `comm_${Date.now()}`,
              username: 'ssallo.dev',
              time: '1s',
              text: targetCommentInput,
              replies: [],
            };
            return { ...p, comments: [...p.comments, newComment] };
          }
        }
        return p;
      })
    );
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        {/* 3. Turn the container into an Animated.View and apply the transform */}
        <Animated.View
          style={[
            styles.panelContainer,
            { transform: [{ translateY }] }
          ]}>

          {/* 4. Attach the pan handlers specifically to the header */}
          <View style={styles.panelHeader} {...panResponder.panHandlers}>
            <View style={styles.grabberLine} />
            <Text style={styles.headerTitle}>Comments</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeAction}>
              <X size={20} color="#111111" />
            </TouchableOpacity>
          </View>

          {post.comments.length === 0 ? (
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
              data={post.comments}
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
                        <Text style={styles.commentUser}>{item.username} </Text>
                        <Text style={styles.timeStamp}>{item.time}</Text>
                      </Text>
                      <Text style={styles.actualText}>{item.text}</Text>
                      <TouchableOpacity
                        onPress={() =>
                          setReplyingTo({
                            id: item.id,
                            username: item.username,
                          })
                        }
                        style={styles.replyButton}>
                        <Text style={styles.replyButtonText}>Reply</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {item.replies.map((reply) => (
                    <View key={reply.id} style={styles.replyMainRow}>
                      <View style={styles.indentIcon}>
                        <CornerDownRight size={14} color="#AEAEB2" />
                      </View>
                      <View style={styles.avatarFallbackSmall}>
                        <User size={12} color="#8E8E93" />
                      </View>
                      <View style={styles.commentContentBlock}>
                        <Text style={styles.commentBodyText}>
                          <Text style={styles.commentUser}>
                            {reply.username}{' '}
                          </Text>
                          {reply.isAuthor && (
                            <Text style={styles.authorBadge}>Author</Text>
                          )}
                          <Text style={styles.timeStamp}> {reply.time}</Text>
                        </Text>
                        <Text style={styles.actualText}>{reply.text}</Text>
                        <TouchableOpacity
                          onPress={() =>
                            setReplyingTo({
                              id: item.id,
                              username: reply.username,
                            })
                          }
                          style={styles.replyButton}>
                          <Text style={styles.replyButtonText}>Reply</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            />
          )}

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 44 : 0}>
            {replyingTo && (
              <View style={styles.replyIndicatorBar}>
                <Text style={styles.replyIndicatorText}>
                  Replying to @{replyingTo.username}
                </Text>
                <TouchableOpacity onPress={() => setReplyingTo(null)}>
                  <Text style={styles.cancelReplyText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            )}
            <View style={styles.inputContainerRow}>
              <View style={styles.inputAvatarFallback}>
                <User size={14} color="#8E8E93" />
              </View>
              <TextInput
                style={styles.textInputBox}
                placeholder={
                  replyingTo
                    ? `Reply to @${replyingTo.username}...`
                    : 'Add a comment...'
                }
                placeholderTextColor="#A0A0A0"
                value={commentInput}
                onChangeText={setCommentInput}
                multiline
              />
              <TouchableOpacity
                onPress={handleSendComment}
                style={styles.sendButtonCircle}>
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
  avatarFallbackSmall: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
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
  replyButton: {
    marginTop: 6,
    alignSelf: 'flex-start'
  },
  replyButtonText: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '700'
  },
  replyMainRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 14,
    paddingLeft: 24,
  },
  indentIcon: { marginRight: 4, paddingTop: 4 },
  authorBadge: {
    fontSize: 11,
    color: '#0095F6',
    fontWeight: '700',
    marginLeft: 4,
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
  replyIndicatorBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F2F2F7',
  },
  replyIndicatorText: { fontSize: 12, color: '#666666' },
  cancelReplyText: { fontSize: 12, color: '#FF3B30', fontWeight: '600' },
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
