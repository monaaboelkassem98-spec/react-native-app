import { StyleSheet, View } from "react-native";
import ProfileCard from "../components/ProfileCard";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ProfileCard name="Mona Mohamed" role="React Native Developer" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F5FA",
    justifyContent: "center",
    alignItems: "center",
  },
});
