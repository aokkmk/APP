import * as ImagePicker from 'expo-image-picker';

const sharedOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  quality: 0.8,
  allowsEditing: true,
  aspect: [4, 3]
};

export const pickImageFromLibrary = async () => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync(sharedOptions);
  if (result.canceled) return null;
  return result.assets[0]?.uri ?? null;
};

export const captureImageWithCamera = async () => {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    return null;
  }

  const result = await ImagePicker.launchCameraAsync(sharedOptions);
  if (result.canceled) return null;
  return result.assets[0]?.uri ?? null;
};
