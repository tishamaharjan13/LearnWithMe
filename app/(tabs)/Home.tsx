import HeadingMenu from "@/components/Header";
import BottomMenu from "@/components/menu";
import { router } from "expo-router";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";

const Dashboard = () => {
  const courses = [
    {
      id: 1,
      title: "React Native Beginner Course",
      img: require("../../assets/images/react.jpg"),
    },
    {
      id: 2,
      title: "Machine Learning Basics",
      img: require("../../assets/images/ml.jpg"),
    },
    {
      id: 3,
      title: "UI/UX for Beginners",
      img: require("../../assets/images/UI.jpg"),
    },
  ];

  return (
    <View style={styles.container}>
      <HeadingMenu />

      <ScrollView style={styles.body}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Learn Something New Today!</Text>
          <Text style={styles.bannerSubtitle}>
            Pick a course and start your adventure
          </Text>
        </View>{" "}
        <Text style={styles.section}>Explore Courses</Text>
        {courses.map((c) => (
          <View key={c.id} style={styles.courses}>
            <Image source={c.img} style={styles.images} />
            <Text style={styles.courseTitle}>{c.title}</Text>
            <TouchableOpacity style={styles.startBtn} onPress={() =>
  router.push({
    pathname: "/AddCourse",
    params: {
      id: c.id,
    },
  })
}
>
              <Text style={styles.startText}>Start Learning</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <BottomMenu />
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  banner: {
    backgroundColor: "#2c2971ff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    alignItems: "center",
  },

  bannerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    marginBottom: 6,
  },

  bannerSubtitle: {
    fontSize: 16,
    color: "#f0f0ff",
    textAlign: "center",
  },

  container: { flex: 1, backgroundColor: "#f5f5f5" },
  body: { padding: 16 },

  section: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },

  courses: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    marginBottom: 15,
  },

  images: {
    width: "100%",
    height: 160,
    borderRadius: 10,
    marginBottom: 10,
  },

  courseTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  startBtn: {
    marginTop: 10,
    paddingVertical: 8,
    backgroundColor: "#007bff",
    borderRadius: 6,
    alignItems: "center",
  },

  startText: {
    color: "#fff",
    fontWeight: "600",
  },
});
