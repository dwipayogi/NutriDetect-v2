import React, { useEffect, useRef } from 'react';
import { Modal, View, Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

interface ScanStatusModalProps {
  visible: boolean;
  isSuccess: boolean;
  message: string;
  duration?: number;
}

export default function ScanStatusModal({ 
  visible, 
  isSuccess, 
  message = isSuccess ? "Berhasil" : "Gagal", 
  duration = 2000 
}: ScanStatusModalProps) {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      progressAnim.setValue(0);
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: duration,
        useNativeDriver: false,
      }).start();
    }
  }, [visible]);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
    >
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, isSuccess ? styles.successBg : styles.errorBg]}>
          <AntDesign 
            name={isSuccess ? "checkcircle" : "exclamationcircle"} 
            size={24} 
            color="white" 
          />
          <Text style={styles.modalText}>{message}</Text>
          <Animated.View style={[
            styles.progressBar,
            {
              width: progressAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%']
              })
            }
          ]} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    position: 'absolute',
    top: 0,
    width: '100%',
    alignItems: 'center',
  },
  modalContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginTop: 40,
    width: Dimensions.get('window').width - 32,
    gap: 12,
    overflow: 'hidden', // Important for progress bar
  },
  successBg: {
    backgroundColor: "#008800",
  },
  errorBg: {
    backgroundColor: "#FF0000",
  },
  modalText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  progressBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
});