import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import CameraViewComponent from '../../components/scanner/CameraView';
import LoadingOverlay from '../../components/common/LoadingOverlay';
import { usePets } from '../../context/PetContext';
import { analyzeImage } from '../../services/mockAI';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const ScannerScreen = ({ navigation }) => {
  const [mode, setMode] = useState('camera'); // 'camera' | 'gallery'
  const [imageUri, setImageUri] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const { activePet } = usePets();
  const insets = useSafeAreaInsets();

  const handleCapture = (uri) => {
    setImageUri(uri);
  };

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Needed', 'Please allow photo library access to upload images.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleAnalyze = async () => {
    if (!imageUri) return;
    setAnalyzing(true);
    const results = await analyzeImage(imageUri, activePet?.type || 'dog');
    setAnalyzing(false);
    navigation.navigate('ScanResult', {
      results,
      imageUri,
      petId: activePet?.id,
    });
  };

  const handleRetake = () => {
    setImageUri(null);
  };

  // Preview mode - show captured/selected image
  if (imageUri) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Header title="Review Image" onBack={handleRetake} />
        <View style={styles.previewContainer}>
          <Image source={{ uri: imageUri }} style={styles.preview} />
          <View style={styles.previewActions}>
            <Button
              title="Retake"
              onPress={handleRetake}
              variant="secondary"
              icon={<Ionicons name="refresh" size={20} color={colors.primary} />}
              style={styles.actionButton}
            />
            <Button
              title="Analyze"
              onPress={handleAnalyze}
              icon={<Ionicons name="search" size={20} color={colors.white} />}
              style={styles.actionButton}
            />
          </View>
          <Text style={styles.hint}>
            {activePet ? `Analyzing for: ${activePet.name} (${activePet.type})` : 'No active pet selected'}
          </Text>
        </View>
        <LoadingOverlay visible={analyzing} message="Sniffing out issues..." />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header title="Scan Pet Health" />

      <View style={styles.modeToggle}>
        <TouchableOpacity
          style={[styles.modeButton, mode === 'camera' && styles.modeButtonActive]}
          onPress={() => setMode('camera')}
        >
          <Ionicons
            name="camera"
            size={20}
            color={mode === 'camera' ? colors.white : colors.textSecondary}
          />
          <Text style={[styles.modeText, mode === 'camera' && styles.modeTextActive]}>Camera</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeButton, mode === 'gallery' && styles.modeButtonActive]}
          onPress={() => setMode('gallery')}
        >
          <Ionicons
            name="images"
            size={20}
            color={mode === 'gallery' ? colors.white : colors.textSecondary}
          />
          <Text style={[styles.modeText, mode === 'gallery' && styles.modeTextActive]}>Gallery</Text>
        </TouchableOpacity>
      </View>

      {mode === 'camera' ? (
        <>
          {!permission?.granted ? (
            <View style={styles.permissionContainer}>
              <Ionicons name="camera-outline" size={64} color={colors.primaryLight} />
              <Text style={styles.permissionTitle}>Camera Access Needed</Text>
              <Text style={styles.permissionText}>
                Allow camera access to scan your pet for health issues
              </Text>
              <Button title="Grant Permission" onPress={requestPermission} />
            </View>
          ) : (
            <View style={styles.cameraContainer}>
              <CameraViewComponent onCapture={handleCapture} />
              <Text style={styles.cameraHint}>
                Position the affected area in the frame
              </Text>
            </View>
          )}
        </>
      ) : (
        <View style={styles.galleryContainer}>
          <Ionicons name="cloud-upload-outline" size={64} color={colors.primaryLight} />
          <Text style={styles.galleryTitle}>Upload Pet Photo</Text>
          <Text style={styles.galleryText}>
            Select a photo from your gallery to analyze for potential health issues
          </Text>
          <Button
            title="Choose Photo"
            onPress={handlePickImage}
            icon={<Ionicons name="images" size={20} color={colors.white} />}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modeToggle: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 4,
  },
  modeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm + 2,
    borderRadius: 10,
  },
  modeButtonActive: {
    backgroundColor: colors.primary,
  },
  modeText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  modeTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
  cameraContainer: {
    flex: 1,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  cameraHint: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  permissionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  permissionText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  galleryContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  galleryTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  galleryText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  previewContainer: {
    flex: 1,
    padding: spacing.md,
  },
  preview: {
    flex: 1,
    borderRadius: 16,
    resizeMode: 'contain',
    backgroundColor: colors.black,
  },
  previewActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  hint: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});

export default ScannerScreen;
