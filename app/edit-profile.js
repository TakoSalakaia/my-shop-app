import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useProfile } from "../hooks/useProfile";

export default function EditProfile() {
  const { profile, updateProfile } = useProfile();

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [birthday, setBirthday] = useState(profile.birthday);
  const [gender, setGender] = useState(profile.gender);

  const formatBirthday = (text) => {
    let cleaned = text.replace(/\D/g, "").slice(0, 8);

    if (cleaned.length >= 5) {
      cleaned = cleaned.replace(/(\d{2})(\d{2})(\d{0,4})/, "$1/$2/$3");
    } else if (cleaned.length >= 3) {
      cleaned = cleaned.replace(/(\d{2})(\d{0,2})/, "$1/$2");
    }

    setBirthday(cleaned);
  };

  const save = () => {
    updateProfile({ name, email, birthday, gender });
    router.back();
  };

  return (
    <ScrollView style={s.container}>
      <Text style={s.title}>Edit Profile</Text>

      <TextInput
        style={s.input}
        value={name}
        onChangeText={setName}
        placeholder="Full Name"
        placeholderTextColor="#777"
      />

      <TextInput
        style={s.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        placeholderTextColor="#777"
      />

      <TextInput
        style={s.input}
        value={birthday}
        onChangeText={formatBirthday}
        placeholder="Birthdate (DD/MM/YYYY)"
        placeholderTextColor="#777"
        keyboardType="numeric"
      />

      <View style={s.dropdown}>
        <Text style={s.dropdownLabel}>Gender</Text>

        {["Male", "Female", "Non-binary", "Other"].map((g) => (
          <TouchableOpacity
            key={g}
            onPress={() => setGender(g)}
            style={[s.option, gender === g && s.optionActive]}
          >
            <Text style={[s.optionText, gender === g && s.optionTextActive]}>
              {g}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={s.saveBtn} onPress={save}>
        <Text style={s.saveText}>Save Changes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 20 },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#111",
    color: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#222",
  },

  dropdown: {
    backgroundColor: "#111",
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#222",
  },

  dropdownLabel: {
    color: "#bbb",
    marginBottom: 10,
    fontSize: 14,
  },

  option: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#222",
  },

  optionActive: {
    backgroundColor: "#b2f26020",
  },

  optionText: {
    color: "#ccc",
    fontSize: 16,
  },

  optionTextActive: {
    color: "#b2f260",
    fontWeight: "700",
  },

  saveBtn: {
    backgroundColor: "#b2f260",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },

  saveText: {
    color: "#000",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 17,
  },
});
