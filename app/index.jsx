import { View, Text, StyleSheet, Pressable, ImageBackground } from 'react-native';
import icedCoffeeImg from '@/assets/images/iced-coffee.png';
import React from 'react';
import { Link } from 'expo-router';

const App = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={icedCoffeeImg}
        resizeMode="cover"
        style={styles.image}
      >
        {/* Title */}
        <Text style={styles.text}>Coffee Shop</Text>

        {/* Styled Explore Button */}
        <Link href="/explore" asChild>
          <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>Explore</Text>
          </Pressable>
        </Link>
        <Link href="/menu" asChild>
  <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
    <Text style={styles.buttonText}>Menu</Text>
  </Pressable>
</Link>


      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  image: {
    width: '100%',
    height: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center', // centers horizontally
  },
  text: {
    color: 'white',
    fontSize: 45,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 30, // space above button
  },
  button: {
    backgroundColor: '#d2691e', // coffee brown
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  buttonPressed: {
    backgroundColor: '#b3591b', // darker on press
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default App;
