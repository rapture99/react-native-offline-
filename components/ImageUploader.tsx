import * as FileSystem from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
    Alert,
    Image,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import { Button, Portal, Text } from "react-native-paper";

export type UploadedFile = {
    id: string; // stable key
    uri: string; // local stored uri (documentDirectory)
    name: string;
    type: string; // mime-ish, e.g. "image/jpeg"
    size?: number;
};

type ResponseImagePickerProps = {
    value: UploadedFile[];
    onChange: (next: UploadedFile[]) => void;
};

const ImageUploader = ({ value, onChange }: ResponseImagePickerProps) => {
    const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

    const askSource = () => {
        Alert.alert("Choose Image Source", "", [
            { text: "Camera", onPress: () => pickImage("camera") },
            { text: "Gallery", onPress: () => pickImage("gallery") },
            { text: "Cancel", style: "cancel" },
        ]);
    };

    const saveToLocalDir = async (
        asset: ImagePicker.ImagePickerAsset
    ): Promise<string> => {
        const filename = asset.fileName || `img-${Date.now()}.jpg`;
        const dest = FileSystem.documentDirectory + filename;

        await FileSystem.copyAsync({
            from: asset.uri,
            to: dest,
        });

        return dest;
    };

    const toUploadedFile = async (
        asset: ImagePicker.ImagePickerAsset
    ): Promise<UploadedFile> => {
        const localUri = await saveToLocalDir(asset);

        return {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            uri: localUri,
            name: asset.fileName || `image-${Date.now()}.jpg`,
            type: asset.type === "video" ? "video/mp4" : "image/jpeg",
            size: (asset as any).fileSize,
        };
    };

    const pickImage = async (source: "camera" | "gallery") => {
        const permission =
            source === "camera"
                ? await ImagePicker.requestCameraPermissionsAsync()
                : await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            Alert.alert(
                "Permission required",
                `Permission for ${source} access is required!`
            );
            return;
        }

        const result =
            source === "camera"
                ? await ImagePicker.launchCameraAsync({
                    mediaTypes: ["images", "videos"] as any,
                    allowsMultipleSelection: true,
                    quality: 1,
                    allowsEditing: true,
                    videoExportPreset: 3,
                    videoQuality: 0,
                    selectionLimit: 10
                })
                : await ImagePicker.launchImageLibraryAsync({
                    mediaTypes: ["images", "videos"] as any,
                    allowsMultipleSelection: true,
                    quality: 1,
                    allowsEditing: true,
                    videoExportPreset: 3,
                    videoQuality: 0,
                    selectionLimit: 10
                });

        if (result.canceled) return;

        // Save each picked image to local dir
        const newFiles = await Promise.all(result.assets.map(toUploadedFile));
        onChange([...value, ...newFiles]);
    };

    const toggleSelect = (id: string) => {
        setSelectedIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const deleteSelected = () => {
        if (selectedIds.size === 0) return;
        Alert.alert("Delete Images", "Delete selected images?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Delete",
                style: "destructive",
                onPress: async () => {
                    const remaining = value.filter((f) => !selectedIds.has(f.id));

                    // Remove from storage too
                    for (const file of value) {
                        if (selectedIds.has(file.id)) {
                            try {
                                await FileSystem.deleteAsync(file.uri, { idempotent: true });
                            } catch { }
                        }
                    }

                    setSelectedIds(new Set());
                    onChange(remaining);
                },
            },
        ]);
    };

    const selectedCount = selectedIds.size;
    const hasImages = value?.length > 0;

    return (
        <View style={styles.container}>
            <View style={styles.buttonRow}>
                <Button mode="text" onPress={askSource} icon={"plus"} style={styles.addButton}>
                    <Text>Add Attachments</Text>
                </Button>

                {selectedCount > 0 && (
                    <Button
                        mode="text"
                        onPress={deleteSelected}
                        icon={"delete"}
                        style={styles.deleteButton}
                    >
                        <Text style={styles.deleteText}>
                            Delete Selected ({selectedCount})
                        </Text>
                    </Button>
                )}
            </View>

            <Text style={styles.tipText}>
                Tip: Tap to view, long-press to select for delete
            </Text>

            {hasImages && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <View style={styles.imageRow}>
                        {value.map((file) => {
                            const isSelected = selectedIds.has(file.id);
                            return (
                                <TouchableOpacity
                                    key={file.id}
                                    onPress={() => setFullscreenImage(file.uri)}
                                    onLongPress={() => toggleSelect(file.id)}
                                    style={[
                                        styles.imageContainer,
                                        isSelected && styles.selectedImage,
                                    ]}
                                >
                                    <Image source={{ uri: file.uri }} style={styles.image} />
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </ScrollView>
            )}

            <Portal>
                <Modal visible={!!fullscreenImage} onDismiss={() => setFullscreenImage(null)}>
                    <SafeAreaView style={styles.modalSafeArea}>
                        <TouchableOpacity
                            style={styles.modalTouchable}
                            onPress={() => setFullscreenImage(null)}
                        >
                            {fullscreenImage && (
                                <Image
                                    source={{ uri: fullscreenImage }}
                                    style={styles.fullscreenImage}
                                    resizeMode="contain"
                                />
                            )}
                        </TouchableOpacity>
                    </SafeAreaView>
                </Modal>
            </Portal>
        </View>
    );
};

export default ImageUploader;

const styles = StyleSheet.create({
    container: { padding: 8 },
    buttonRow: { flexDirection: "row", justifyContent: "space-between" },
    addButton: { marginRight: 8 },
    deleteButton: { marginLeft: 8 },
    deleteText: { color: "red" },
    tipText: { marginTop: 6, fontSize: 12, color: "#666" },
    scrollView: { marginTop: 8 },
    imageRow: { flexDirection: "row", gap: 8 },
    imageContainer: {
        marginRight: 8,
        borderWidth: 2,
        borderColor: "transparent",
        borderRadius: 6,
    },
    selectedImage: {
        borderColor: "red",
    },
    image: { width: 80, height: 80, borderRadius: 6 },
    modalSafeArea: { flex: 1, backgroundColor: "#000" },
    modalTouchable: { flex: 1, justifyContent: "center", alignItems: "center" },
    fullscreenImage: { width: "100%", height: "100%" },
});
