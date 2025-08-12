import { View, Text, StyleSheet, ImageBackground, Dimensions, SafeAreaView } from 'react-native';
import coffeesplash from '@/assets/images/coffee-splash.png';
import React from 'react';

const { width, height } = Dimensions.get('window');

const Explore = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground source={coffeesplash} style={styles.image}>
        <View style={styles.overlay}>
          <Text style={styles.text}>About us</Text>
          <Text style={styles.info}>Our cafe has been a hidden gem since 20 years</Text>
          <Text style={styles.info}>You can find us in Bandra(w)</Text>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'center', // vertical centering
    alignItems: 'center', // horizontal centering
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.3)', // more contrast
    padding: width * 0.05,
    borderRadius: 10,
  },
  text: {
    color: 'white',
    fontSize: width * 0.09, // responsive size
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: height * 0.02,
  },
  info: {
    color: 'white',
    fontSize: width * 0.05, // responsive size
    // textAlign: 'center',
    marginBottom: height * 0.01,
  },
});

export default Explore;
