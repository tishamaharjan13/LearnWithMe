import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from "react-native";

const course = {
  title: "React Native Beginner Course",
  img: require("../../assets/images/react.jpg"),
};

// Free / Paid lessons
const lessons = [
  {
    id: 1,
    title: "React Native Tutorial for Beginners – Mosh",
    videoUrl: "https://www.youtube.com/watch?v=0-S5a0eXPoc",
    isFree: true,
  },
  {
    id: 2,
    title: "React Native Crash Course – Net Ninja",
    videoUrl: "https://www.youtube.com/watch?v=qSRrxpdMpVc",
    isFree: true,
  },
  {
    id: 3,
    title: "React Native with Expo – Academind",
    videoUrl: "https://www.youtube.com/watch?v=VozPNrt-LfE",
    isFree: false,
  },
];

export default function CourseLearningPage() {
  const handleLessonPress = (lesson: typeof lessons[0]) => {
    if (lesson.isFree) {
      Linking.openURL(lesson.videoUrl);
    } else {
      Alert.alert(
        "Paid Lesson",
        "This lesson requires payment. Please purchase to access.",
        [{ text: "OK" }]
      );
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={course.img} style={styles.image} />

      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.sub}>Start your journey with React Native</Text>

      <Text style={styles.section}>Lessons</Text>
      {lessons.map((lesson) => (
        <TouchableOpacity
          key={lesson.id}
          style={[
            styles.lessonBox,
            lesson.isFree ? styles.freeLesson : styles.paidLesson,
          ]}
          onPress={() => handleLessonPress(lesson)}
        >
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={styles.lessonTitle}>{lesson.title}</Text>
            <Text style={lesson.isFree ? styles.freeTag : styles.paidTag}>
              {lesson.isFree ? "Free" : "Paid"}
            </Text>
          </View>
          <Text style={styles.watchText}>▶ Watch Video</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 5 },
  sub: { fontSize: 16, color: "#666", marginBottom: 20 },
  section: { fontSize: 20, fontWeight: "700", marginBottom: 10 },
  lessonBox: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  freeLesson: { backgroundColor: "#eef6ff" },
  paidLesson: { backgroundColor: "#ffeaea" },
  lessonTitle: { fontSize: 17, fontWeight: "600", flex: 1 },
  watchText: {
    fontSize: 15,
    color: "#1e90ff",
    fontWeight: "600",
    marginTop: 5,
    textDecorationLine: "underline",
  },
  freeTag: {
    color: "#1e90ff",
    fontWeight: "700",
    backgroundColor: "#d0e8ff",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 13,
  },
  paidTag: {
    color: "#ff3b30",
    fontWeight: "700",
    backgroundColor: "#ffd6d6",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 13,
  },
});
