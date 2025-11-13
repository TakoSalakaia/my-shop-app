import { yupResolver } from "@hookform/resolvers/yup";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import * as yup from "yup";

const loginSchema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "At least 6 characters").required("Password is required"),
});

export default function Login() {
  const router = useRouter();
  const [remember, setRemember] = useState(false);

  const {
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    router.replace("/(tabs)");
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>Sign In</Text>

      <Text style={s.label}>Email</Text>
      <TextInput
        style={[s.input, errors.email && s.inputErr]}
        placeholder="Enter your email"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={(t) => setValue("email", t, { shouldValidate: true })}
      />
      {errors.email && <Text style={s.err}>{errors.email.message}</Text>}

      <Text style={s.label}>Password</Text>
      <TextInput
        style={[s.input, errors.password && s.inputErr]}
        placeholder="Enter your password"
        placeholderTextColor="#888"
        secureTextEntry
        onChangeText={(t) => setValue("password", t, { shouldValidate: true })}
      />
      {errors.password && <Text style={s.err}>{errors.password.message}</Text>}

      <TouchableOpacity
        style={[s.btn, !isValid && s.btnDisabled]}
        onPress={handleSubmit(onSubmit)}
        disabled={!isValid}
      >
        <Text style={s.btnText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/register")}>
        <Text style={s.link}>Don’t have an account? <Text style={s.linkBold}>Register</Text></Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center", backgroundColor: "#000" },
  title: { fontSize: 30, fontWeight: "800", color: "#fff", marginBottom: 30, textAlign: "center" },
  label: { color: "#fff", marginTop: 15, marginBottom: 5 },
  input: { backgroundColor: "#1a1a1a", color: "#fff", padding: 14, borderRadius: 8 },
  inputErr: { borderColor: "red", borderWidth: 1 },
  btn: { backgroundColor: "#b2f260", padding: 17, borderRadius: 10, marginTop: 25 },
  btnDisabled: { opacity: 0.6 },
  btnText: { textAlign: "center", color: "#000", fontWeight: "700", fontSize: 18 },
  err: { color: "red", fontSize: 13 },
  link: { color: "#aaa", textAlign: "center", marginTop: 20 },
  linkBold: { color: "#b2f260", fontWeight: "bold" },
});
