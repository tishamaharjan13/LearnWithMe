import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
// import AllCourses from "@/app/(tabs)/Courses";
import Dashboard from "@/app/(tabs)/Home";
import MyCourses from "@/app/(tabs)/Courses";
import { useRouter } from "expo-router";


const BottomMenu = () => {
   const router = useRouter();
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.item} onPress={() => router.push("/(tabs)/Home")}>
        <Ionicons name="home-outline" size={22} color="#333" />
        <Text style={styles.label}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <Ionicons name="grid-outline" size={22} color="#333" />
        <Text style={styles.label}>Categories</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} onPress={() => router.push("/(tabs)/Courses")}>
        <Ionicons name="book-outline" size={22} color="#333" />
        <Text style={styles.label}>My Courses</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <Ionicons name="chatbubbles-outline" size={22} color="#333" />
        <Text style={styles.label}>Communities</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <Ionicons name="person-outline" size={22} color="#333" />
        <Text style={styles.label}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

export default BottomMenu;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 10,
    elevation: 3,
  },
  item: {
    alignItems: "center",
  },
  label: {
    fontSize: 12,
    marginTop: 3,
  },
});
