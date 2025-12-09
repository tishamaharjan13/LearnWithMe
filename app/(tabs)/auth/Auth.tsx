import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { auth, db } from "../../../scripts/script";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { get, ref, set } from "firebase/database";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../App";

type AuthScreenProp = NativeStackNavigationProp<RootStackParamList, "SignIn">;

const AuthScreen = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);

  const navigation = useNavigation<AuthScreenProp>();


  const chosenLessons = ["React Native Basics", "Firebase Integration"];

const handleSignUp = async () => {
  if (!email || !password) {
    Alert.alert("Error", "Email and password cannot be empty");
    return;
  }
  if (password !== confirmPassword) {
    Alert.alert("Error", "Passwords do not match");
    return;
  }

  try {
    // 1️⃣ Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2️⃣ Get last counter from Firebase
    const counterRef = ref(db, "counters/users");
    const counterSnap = await get(counterRef);
    let nextNumber = 1; // start from 1 if no counter exists

    if (counterSnap.exists()) {
      nextNumber = counterSnap.val() + 1;

    await set(counterRef, nextNumber);

    const customId = `LWM_${String(nextNumber).padStart(3, "0")}`;

   await set(ref(db, `users/${customId}`), {
  email,
  lessons: chosenLessons,
});


    Alert.alert("Success", `Account created! Your ID is ${customId}`);
    onLogin(); 
  }} catch (error: any) {
    if (error.code === "auth/email-already-in-use") {
      Alert.alert("Error", "Email already in use. Try signing in.");
    } else if (error.code === "auth/invalid-email") {
      Alert.alert("Error", "Invalid email format.");
    } else if (error.code === "auth/weak-password") {
      Alert.alert("Error", "Password should be at least 6 characters.");
    } else {
      Alert.alert("Error", error.message);
    }
  }
};


  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Email and password cannot be empty");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      Alert.alert("Success", "Logged in!");
    onLogin(); // Switch to Home
    } catch (error: any) {
      if (error.code === "auth/user-not-found") {
        Alert.alert("Error", "Email not found. Please sign up first.");
      } else if (error.code === "auth/wrong-password") {
        Alert.alert("Error", "Incorrect password. Try again.");
      } else {
        Alert.alert("Error", error.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isSignUp ? "Sign Up" : "Sign In"}</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />

      {isSignUp && (
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          value={confirmPassword}
          secureTextEntry
          onChangeText={setConfirmPassword}
        />
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={isSignUp ? handleSignUp : handleSignIn}
      >
        <Text style={styles.buttonText}>{isSignUp ? "Sign Up" : "Sign In"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
        <Text style={styles.switchText}>
          {isSignUp
            ? "Already have an account? Sign In"
            : "Don't have an account? Sign Up"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 32,
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginBottom: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  switchText: {
    color: "#007AFF",
    marginTop: 10,
  },
});
