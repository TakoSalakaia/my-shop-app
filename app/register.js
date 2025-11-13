import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import * as yup from "yup";

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
  confirm: yup.string().oneOf([yup.ref("password")], "Passwords must match"),
});

export default function Register() {
  const router = useRouter();

  const {
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const submit = () => {
    alert("Registered!");
    router.replace("/");
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>Create Account</Text>

      <Text style={s.label}>Email</Text>
      <TextInput style={s.input} onChangeText={(t) => setValue("email", t, { shouldValidate: true })} />

      {errors.email && <Text style={s.err}>{errors.email.message}</Text>}

      <Text style={s.label}>Password</Text>
      <TextInput style={s.input} secureTextEntry onChangeText={(t) => setValue("password", t, { shouldValidate: true })} />

      {errors.password && <Text style={s.err}>{errors.password.message}</Text>}

      <Text style={s.label}>Confirm Password</Text>
      <TextInput style={s.input} secureTextEntry onChangeText={(t) => setValue("confirm", t, { shouldValidate: true })} />

      {errors.confirm && <Text style={s.err}>{errors.confirm.message}</Text>}

      <TouchableOpacity style={[s.btn, !isValid && s.btnDisabled]} onPress={handleSubmit(submit)} disabled={!isValid}>
        <Text style={s.btnText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/")}>
        <Text style={s.link}>Already have an account? <Text style={s.linkBold}>Sign in</Text></Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center", backgroundColor: "#000" },
  title: { color: "#fff", fontSize: 30, textAlign: "center", marginBottom: 25 },
  label: { color: "#fff", marginTop: 15 },
  input: { backgroundColor: "#1a1a1a", color: "#fff", padding: 14, borderRadius: 10, marginTop: 5 },
  btn: { backgroundColor: "#b2f260", padding: 18, borderRadius: 10, marginTop: 25 },
  btnDisabled: { opacity: 0.5 },
  btnText: { textAlign: "center", fontWeight: "700", color: "#111", fontSize: 18 },
  err: { color: "red", fontSize: 13 },
  link: { textAlign: "center", color: "#aaa", marginTop: 25 },
  linkBold: { color: "#b2f260" },
});
