import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons} from "@expo/vector-icons";

const HeadingMenu=() => {
  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Search courses..."
        style={styles.search}
      />
      <TouchableOpacity>
        <Ionicons name="notifications-outline" size={26} color="#333" />
      </TouchableOpacity>
    </View>
  );
};

export default HeadingMenu;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#fff",
    elevation: 3,
    marginTop:40,
  },
  search: {
    flex: 1,
    height: 38,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginHorizontal: 10,
  },
});
