import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import BottomMenu from "@/components/menu";
import HeadingMenu from "@/components/Header";
import RaiseTicketForm from "../../components/TicketRaise";



const Profile = () => {
  const [showTicketForm, setShowTicketForm] = useState(false);
  return (
    <View style={styles.container}>
      <ScrollView style={styles.body}>
        {/* ---- TOP SECTION ---- */}
        <View style={styles.topSection}>
          {/* <Image
            // source={require("../../assets/images/profile.png")}
            style={styles.avatar}
          /> */}
          <Text style={styles.name}>Tisha Maharjan</Text>
          <Text style={styles.email}>tisha@example.com</Text>

          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* ---- STATS ---- */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>27h</Text>
            <Text style={styles.statLabel}>Hours</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>

        {/* ---- SETTINGS ---- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Account Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Notifications</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Privacy & Security</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option}onPress={() => setShowTicketForm(true)}>
            <Text style={styles.optionText}>Raise a ticket</Text>
          </TouchableOpacity>
          {showTicketForm && <RaiseTicketForm/>}
        </View>

        {/* ---- LOGOUT ---- */}
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>

      <BottomMenu />
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fafafa"},
  body: { padding: 16},

  topSection: {
    alignItems: "center",
    marginBottom: 20,
    marginTop:60,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 60,
    marginBottom: 12,
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
  },

  email: {
    color: "#777",
    marginBottom: 10,
  },

  editBtn: {
    backgroundColor: "#2c2971",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  editText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
  },

  statBox: {
    backgroundColor: "#fff",
    padding: 16,
    width: "32%",
    borderRadius: 12,
    elevation: 2,
    alignItems: "center",
  },

  statNumber: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2c2971",
  },

  statLabel: {
    color: "#777",
    marginTop: 4,
    fontSize: 12,
  },

  section: {
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  option: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 1,
  },

  optionText: {
    fontSize: 16,
  },

  logoutBtn: {
    backgroundColor: "#ff4d4d",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
