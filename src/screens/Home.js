import { Button, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from 'react-native-vector-icons/AntDesign';
import RecCard from '../component/RecCard';

const Home = ({navigation}) => {
  
  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Text style={styles.mainHeading}>All Recipes</Text>
        <Pressable onPress={() => navigation.navigate('Add Recipe')}>
          <AntDesign name="plussquare" color="#E23D28" size={30} />
        </Pressable>
      </View>
      <RecCard />
    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 30,
    marginVertical: 25,
  },
  mainHeading: {
    fontSize: 20,
    fontWeight: 600,
    fontFamily: "times new roman",
  },
})