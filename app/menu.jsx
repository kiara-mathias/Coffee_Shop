import { 
  StyleSheet, 
  Appearance, 
  Platform, 
  SafeAreaView, 
  ScrollView, 
  FlatList, 
  Text, 
  View, 
  Image 
} from "react-native";

import { Colors } from "../constants/Colors";  // ✅ relative path
import { MENU_ITEMS } from "../constants/menu"; // ✅ relative path
import { menu_images } from "../constants/menu-images"; // ✅ relative path

export default function MenuScreen() {
  const colorScheme = Appearance.getColorScheme();
  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;
  const styles = createStyles(theme, colorScheme);

  const Container = Platform.OS === "web" ? ScrollView : SafeAreaView;

  return (
    <Container style={styles.container}>
      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image 
              source={menu_images[item.id]} // ✅ safer lookup
              style={styles.image} 
              resizeMode="contain"
            />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
      />
    </Container>
  );
}

function createStyles(theme, colorScheme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      padding: 15,
    },
    item: {
      backgroundColor: colorScheme === "dark" ? "#1E1E1E" : "#FFFFFF",
      borderRadius: 12,
      padding: 15,
      marginBottom: 20,
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 3,
    },
    title: {
      fontSize: 20,
      fontWeight: "bold",
      color: theme.text,
      marginTop: 10,
      marginBottom: 6,
      textAlign: "center",
    },
    description: {
      fontSize: 14,
      color: theme.text,
      opacity: 0.8,
      textAlign: "center",
      paddingHorizontal: 10,
    },
    image: {
      width: 120,
      height: 120,
      borderRadius: 10,
    },
  });
}
