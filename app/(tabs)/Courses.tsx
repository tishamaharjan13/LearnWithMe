import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import BottomMenu from "@/components/menu";
import HeadingMenu from "@/components/Header";

const MyCourses = () => {
  const [activeTab, setActiveTab] = useState("Ongoing");

  const ongoing = [
    {
      id: 1,
      title: "React Native Beginner",
      subtitle: "Next: State Management",
      time: "2hr 21min",
      progress: 42,
      img: require("../../assets/images/react.jpg"),
    },
    {
      id: 2,
      title: "UI/UX Design Pro",
      subtitle: "Next: Design System",
      time: "56min",
      progress: 60,
      img: require("../../assets/images/UI.jpg"),
    },
  ];

  return (
    <View style={styles.container}>
      <HeadingMenu />

      <ScrollView style={styles.body}>
        <Text style={styles.title}>My Courses</Text>

        {/* ---- TABS ---- */}
        <View style={styles.tabs}>
          {["Ongoing", "Completed", "Saved"].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ---- MESSAGE ---- */}
        <Text style={styles.message}>Keep Learning! You're doing great 👏</Text>

        {/* ---- ONGOING COURSES ---- */}
        {ongoing.map((c) => (
          <View key={c.id} style={styles.card}>
            <View style={styles.cardTop}>
              <Image source={c.img} style={styles.img} />
              <TouchableOpacity>
                <Text style={styles.heart}>♡</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.courseTitle}>{c.title}</Text>
            <Text style={styles.subtitle}>{c.subtitle}</Text>
            <Text style={styles.time}>{c.time}</Text>

            {/* Progress bar */}
            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${c.progress}%` },
                ]}
              />
            </View>

            <TouchableOpacity style={styles.continueBtn}>
              <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <BottomMenu />
    </View>
  );
};

export default MyCourses;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fafafa" },
  body: { padding: 16 },

  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 14,
  },

  tabs: {
    flexDirection: "row",
    marginBottom: 12,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: "#eee",
  },
  activeTab: {
    backgroundColor: "#2c2971",
  },
  tabText: {
    fontSize: 14,
    color: "#444",
  },
  activeTabText: {
    color: "#fff",
  },

  message: {
    color: "#777",
    marginBottom: 16,
    fontSize: 14,
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    elevation: 2,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  img: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },

  heart: {
    fontSize: 22,
    color: "#a0a0a0",
  },

  courseTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 10,
  },

  subtitle: {
    color: "#777",
    marginTop: 4,
  },

  time: {
    color: "#777",
    fontSize: 12,
    marginTop: 4,
  },

  progressBackground: {
    width: "100%",
    height: 8,
    backgroundColor: "#ddd",
    borderRadius: 10,
    marginTop: 10,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#6a35ff",
    borderRadius: 10,
  },

  continueBtn: {
    backgroundColor: "#2c2971",
    marginTop: 12,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  continueText: {
    color: "#fff",
    fontWeight: "700",
  },
});
