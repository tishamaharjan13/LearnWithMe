import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { db } from "../scripts/script";
import { get, set, ref } from "firebase/database";

const RaiseTicketForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");

  const handleForm = async () => {
  if (!name || !email || !category || !message) {
    Alert.alert("Please fill in all fields");
    return;
  }

  try {
    const counterRef = ref(db, "ticketCounter");
    const counterSnap = await get(counterRef);

    let nextId = 1;
    if (counterSnap.exists()) {
      nextId = counterSnap.val() + 1;
    }

    const ticketRef = ref(db, `tickets/${nextId}`);
    await set(ticketRef, {
      ticketId: nextId,
      name,
      email,
      category,
      message,
      status: "Open",
    });

    await set(counterRef, nextId);

    Alert.alert(`Ticket submitted! Your Ticket ID is ${nextId}`);

    setName("");
    setEmail("");
    setCategory("");
    setMessage("");

  } catch (error) {
    console.error("Error:", error);
    Alert.alert("Failed to submit ticket");
  }
};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Raise a Ticket</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Your name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Text style={styles.label}>Category</Text>
      <TextInput
        style={styles.input}
        placeholder="Technical Issue / Feedback / Payment"
        value={category}
        onChangeText={setCategory}
      />

      <Text style={styles.label}>Message</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Describe your issue or request"
        value={message}
        onChangeText={setMessage}
        multiline
        numberOfLines={5}
      />

      <TouchableOpacity style={styles.button} onPress={handleForm}>
        <Text style={styles.buttonText}>Submit Ticket</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default RaiseTicketForm;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fafafa",
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
    color: "#2c2971",
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#2c2971",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
