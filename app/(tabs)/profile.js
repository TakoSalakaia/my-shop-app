import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from "react-native";
import { useProfile } from "../../hooks/useProfile";

export default function Profile() {
  const { profile } = useProfile();

  return (
    <SafeAreaView style={s.safeArea}>
      <ScrollView
        style={s.container}
        contentContainerStyle={{ paddingTop: 20, paddingBottom: 60 }}
      >
        <View style={s.header}>
          <Image style={s.avatar} source={{ uri: profile.avatar }} />

          <TouchableOpacity
            style={s.changePhoto}
            onPress={() => router.push("/camera")}
          >
            <Ionicons name="camera-outline" size={20} color="#b2f260" />
            <Text style={s.changePhotoText}>Change Photo</Text>
          </TouchableOpacity>

          <Text style={s.name}>{profile.name}</Text>
          <Text style={s.email}>{profile.email}</Text>

          <TouchableOpacity
            style={s.editBtn}
            onPress={() => router.push("/edit-profile")}
          >
            <Ionicons name="create-outline" size={18} color="#b2f260" />
            <Text style={s.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Personal Information</Text>

          <InfoRow label="Full Name" value={profile.name} />
          <InfoRow label="Birthdate" value={profile.birthday} />
          <InfoRow label="Gender" value={profile.gender} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={s.row}>
      <Text style={s.label}>{label}</Text>
      <Text style={s.value}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
 
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },

  
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  header: {
    alignItems: "center",
    paddingVertical: 30,
    paddingTop: 20, 
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: "#b2f260",
  },

  changePhoto: {
    flexDirection: "row",
    marginTop: 12,
    marginBottom: 12,
  },

  changePhotoText: {
    color: "#b2f260",
    marginLeft: 6,
    fontWeight: "600",
  },

  name: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
  },

  email: {
    color: "#bbb",
    marginTop: 4,
  },

  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
  },

  editText: {
    color: "#b2f260",
    marginLeft: 6,
    fontWeight: "600",
  },

  section: {
    marginTop: 25,
    backgroundColor: "#0f0f0f",
    padding: 18,
    borderRadius: 14,
    marginHorizontal: 16,
  },

  sectionTitle: {
    color: "#b2f260",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },

  label: {
    color: "#aaa",
  },

  value: {
    color: "#fff",
    fontWeight: "600",
  },
});