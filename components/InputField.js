import { StyleSheet, Text, TextInput, View } from "react-native";

export default function InputField({ label, error, ...props }) {
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput style={[s.input, error && s.inputErr]} {...props} />
      {!!error && <Text style={s.err}>{error}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  label: { marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12 },
  inputErr: { borderColor: "#d00" },
  err: { color: "#d00", marginTop: 4 }
});
