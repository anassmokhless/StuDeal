import { useContext, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { colors } from "../theme";

const Login = () => {
  const { signIn, signUp } = useContext(AuthContext);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<boolean>(false);

  const onSignIn = async () => {
    setBusy(true);
    setError(await signIn(email, password));
    setBusy(false);
  };

  const onSignUp = async () => {
    setBusy(true);
    setError(await signUp(email, password));
    setBusy(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>StuDeal</Text>
      <TextInput
        style={styles.input}
        placeholder="E-mailadres"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Wachtwoord (minstens 6 tekens)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button
        title="Inloggen"
        color={colors.primary}
        onPress={onSignIn}
        disabled={busy}
      />
      <Button
        title="Registreren"
        color={colors.primary}
        onPress={onSignUp}
        disabled={busy}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    gap: 12,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 40,
    fontWeight: "800",
    textAlign: "center",
    color: colors.primary,
    marginBottom: 32,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
  },
});

export default Login;
