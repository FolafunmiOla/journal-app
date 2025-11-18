import React, { useEffect, useRef } from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  ModalProps as RNModalProps,
  ViewStyle,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * Modal Component - Professional overlay dialog with animations
 * 
 * 🎓 LEARNING: Modal with entrance/exit animations
 * - Backdrop fades in/out
 * - Content slides up + fades in
 * - Smooth, professional feel
 */

export type ModalSize = 'small' | 'medium' | 'large' | 'full';

interface ModalProps extends Omit<RNModalProps, 'visible'> {
  /** Is the modal visible? */
  isVisible: boolean;
  
  /** Function called when modal should close */
  onClose: () => void;
  
  /** Modal title (optional) */
  title?: string;
  
  /** Modal content */
  children: React.ReactNode;
  
  /** Size of the modal */
  size?: ModalSize;
  
  /** Show close button? */
  showCloseButton?: boolean;
  
  /** Can close by clicking backdrop? */
  closeOnBackdrop?: boolean;
  
  /** Custom container style */
  containerStyle?: ViewStyle;
}

export const Modal: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  title,
  children,
  size = 'medium',
  showCloseButton = true,
  closeOnBackdrop = true,
  containerStyle,
  ...props
}) => {
  // 🎓 LEARNING: Animation values
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const contentScale = useRef(new Animated.Value(0.9)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;

  // 🎓 LEARNING: Animate in when visible
  useEffect(() => {
    if (isVisible) {
      Animated.parallel([
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(contentScale, {
          toValue: 1,
          speed: 12,
          bounciness: 6,
          useNativeDriver: true,
        }),
        Animated.timing(contentOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Reset for next time
      backdropOpacity.setValue(0);
      contentScale.setValue(0.9);
      contentOpacity.setValue(0);
    }
  }, [isVisible, backdropOpacity, contentScale, contentOpacity]);

  // 🎓 LEARNING: useEffect for side effects
  // This prevents body scroll when modal is open (web only)
  useEffect(() => {
    if (isVisible && typeof document !== 'undefined') {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isVisible]);

  // 🎓 LEARNING: Handle backdrop click
  // If user clicks the dark background, close the modal
  const handleBackdropPress = () => {
    if (closeOnBackdrop) {
      onClose();
    }
  };

  return (
    <RNModal
      visible={isVisible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
      {...props}
    >
      {/* 🎓 ANIMATED BACKDROP */}
      <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={handleBackdropPress} />
        
        {/* 🎓 ANIMATED MODAL CONTENT */}
        <Animated.View
          style={[
            styles.modalContainer,
            styles[`${size}Container` as keyof typeof styles],
            {
              opacity: contentOpacity,
              transform: [{ scale: contentScale }],
            },
            containerStyle,
          ]}
        >
          {/* 🎓 HEADER: Title and close button */}
          {(title || showCloseButton) && (
            <View style={styles.header}>
              {title && <Text style={styles.title}>{title}</Text>}
              {showCloseButton && (
                <TouchableOpacity 
                  style={styles.closeButton}
                  onPress={onClose}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons name="close" size={24} color="#3C3C43" />
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* 🎓 CONTENT: Whatever you put inside the Modal */}
          <View style={styles.content}>
            {children}
          </View>
        </Animated.View>
      </Animated.View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  // 🎓 BACKDROP: Semi-transparent dark overlay
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // 50% black
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },

  // 🎓 BASE MODAL STYLES
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    maxHeight: '90%', // Don't let modal get too tall
  },

  // 🎓 SIZE VARIANTS
  smallContainer: {
    width: '80%',
    maxWidth: 400,
  },
  mediumContainer: {
    width: '90%',
    maxWidth: 600,
  },
  largeContainer: {
    width: '95%',
    maxWidth: 800,
  },
  fullContainer: {
    width: '100%',
    height: '100%',
    maxHeight: '100%',
    borderRadius: 0,
  },

  // 🎓 HEADER SECTION
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
    flex: 1,
  },
  closeButton: {
    padding: 4,
    marginLeft: 12,
  },

  // 🎓 CONTENT SECTION
  content: {
    padding: 20,
  },
});

// 🎓 USAGE EXAMPLES:
// 
// Basic:
// <Modal isVisible={showModal} onClose={() => setShowModal(false)}>
//   <Text>Hello Modal!</Text>
// </Modal>
//
// With Title:
// <Modal 
//   isVisible={showModal} 
//   onClose={() => setShowModal(false)}
//   title="Confirm Delete"
// >
//   <Text>Are you sure?</Text>
//   <Button onPress={handleDelete}>Delete</Button>
// </Modal>
//
// Full Screen:
// <Modal isVisible={showModal} onClose={close} size="full">
//   <Text>Full screen content!</Text>
// </Modal>
