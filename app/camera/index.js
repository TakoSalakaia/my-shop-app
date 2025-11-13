import { useRef, useState } from "react";
import { View, TouchableOpacity, Image, StyleSheet, Text } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useProfile } from "../../hooks/useProfile";
import { router } from "expo-router";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  const [photo, setPhoto] = useState(null);
  const { updateProfile } = useProfile();

  if (!permission) return <View style={s.center}><Text style={s.text}>Loading...</Text></View>;

  if (!permission.granted) {
    return (
      <View style={s.center}>
        <Text style={s.text}>Camera permission is required</Text>
        <TouchableOpacity style={s.btn} onPress={requestPermission}>
          <Text style={s.btnText}>Allow Camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const result = await cameraRef.current.takePictureAsync();
    setPhoto(result.uri);
  };

  const savePhoto = () => {
    if (!photo) return;
    updateProfile({ avatar: photo });
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      {!photo ? (
        <CameraView
          ref={cameraRef}
          style={{ flex: 1 }}
          facing="front"
        >
          <View style={s.captureContainer}>
            <TouchableOpacity style={s.shotBtn} onPress={takePhoto} />
          </View>
        </CameraView>
      ) : (
        <View style={s.preview}>
          <Image source={{ uri: photo }} style={s.previewImg} />

          <View style={s.actions}>
            <TouchableOpacity style={s.btn2} onPress={() => setPhoto(null)}>
              <Text style={s.btn2Text}>Retake</Text>
            </TouchableOpacity>

            <TouchableOpacity style={s.btn2} onPress={savePhoto}>
              <Text style={s.btn2Text}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  text: { color: "#fff", marginBottom: 10 },
  btn: { backgroundColor: "#b2f260", padding: 14, borderRadius: 10 },
  btnText: { fontWeight: "700", color: "#000" },

  captureContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 40,
  },
  shotBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#fff",
  },
  preview: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  previewImg: {
    width: "80%",
    height: "60%",
    borderRadius: 20,
    marginBottom: 20,
  },
  actions: {
    flexDirection: "row",
    gap: 20,
  },
  btn2: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "#b2f260",
    borderRadius: 10,
  },
  btn2Text: { fontWeight: "700", color: "#000" },
});
