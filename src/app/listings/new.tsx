import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useContext, useEffect, useState } from "react";
import {
  Button,
  Image,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { AuthContext } from "../../context/AuthContext";
import { ListingsContext } from "../../context/ListingsContext";
import { createListing, uploadPhoto } from "../../lib/listings";
import { colors } from "../../theme";
import { CATEGORIES } from "../../types";
import { getPosition } from "../../utils/location";
import { loadProfile, saveProfile } from "../../utils/profile";

const NewListingScreen = () => {
  const { session } = useContext(AuthContext);
  const { reload } = useContext(ListingsContext);
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [price, setPrice] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [contact, setContact] = useState<string>("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [error, setError] = useState<string>("");
  const [busy, setBusy] = useState<boolean>(false);

  const headerHeight = useHeaderHeight();
  const userId = session?.user.id;

  useEffect(() => {
    const loadSavedProfile = async () => {
      if (userId === undefined) return;
      const profile = await loadProfile(userId);
      if (profile !== null) {
        setName(profile.name);
        setContact(profile.contact);
      }
    };
    loadSavedProfile();
  }, [userId]);

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setError("Geen toegang tot de camera. Je kan plaatsen zonder foto.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      quality: 0.5,
    });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const onSave = async () => {
    if (userId === undefined) return;

    if (title.trim() === "" || name.trim() === "" || contact.trim() === "") {
      setError("Titel, naam en contact zijn verplicht.");
      return;
    }

    const priceNumber = Number(price.replace(",", "."));
    if (price.trim() !== "" && (isNaN(priceNumber) || priceNumber < 0)) {
      setError("Geef een geldige prijs in.");
      return;
    }

    setError("");
    setBusy(true);
    try {
      await saveProfile(userId, { name: name.trim(), contact: contact.trim() });
      const photoUrl = photoUri === null ? null : await uploadPhoto(photoUri);
      const position = await getPosition();
      await createListing({
        title: title.trim(),
        description: description.trim(),
        category: category,
        price: price.trim() === "" ? null : priceNumber,
        photo_url: photoUrl,
        seller_name: name.trim(),
        seller_contact: contact.trim(),
        latitude: position === null ? null : position.latitude,
        longitude: position === null ? null : position.longitude,
      });
      await reload();
      router.back();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Er ging iets mis.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {photoUri !== null ? (
          <Image source={{ uri: photoUri }} style={styles.photo} />
        ) : (
          <View style={styles.photo} />
        )}
        <Button
          title={photoUri === null ? "Foto nemen" : "Andere foto nemen"}
          color={colors.primary}
          onPress={takePhoto}
        />

        <Text style={styles.label}>Titel</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} />

        <Text style={styles.label}>Beschrijving</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <Text style={styles.label}>Categorie</Text>
        <View style={styles.row}>
          {CATEGORIES.map((item) => (
            <Pressable
              key={item}
              style={[styles.chip, item === category && styles.chipSelected]}
              onPress={() => setCategory(item)}
            >
              <Text
                style={[
                  styles.chipText,
                  item === category && styles.chipSelectedText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Prijs in euro (leeg = gratis)</Text>
        <TextInput
          style={styles.input}
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Je naam</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        <Text style={styles.label}>Contact (gsm of e-mail)</Text>
        <TextInput
          style={styles.input}
          value={contact}
          onChangeText={setContact}
        />

        {error !== "" && <Text style={styles.error}>{error}</Text>}
        <Button
          title={busy ? "Bezig..." : "Plaatsen"}
          color={colors.primary}
          onPress={onSave}
          disabled={busy}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    padding: 20,
    gap: 6,
  },
  photo: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    backgroundColor: colors.border,
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginTop: 10,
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
  multiline: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  chip: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 20,
    justifyContent: "center",
    backgroundColor: colors.neutral,
  },
  chipSelected: {
    backgroundColor: colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.neutralText,
  },
  chipSelectedText: {
    color: colors.surface,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    marginVertical: 6,
  },
});

export default NewListingScreen;
