import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import ScreenChange from './src/navigation/ScreenChange';
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  return (
    <SafeAreaView style={styles.appContainer}>
      <ScreenChange />
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: "#010B13",
    color: "#F5FFFA",
  }
})