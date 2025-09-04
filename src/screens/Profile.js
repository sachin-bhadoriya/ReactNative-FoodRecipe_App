import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import bgImage from "../image/bg.png"
import dpImage from "../image/dp.jpg"
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Profile = ({ navigation }) => {
  return (
    <ImageBackground source={bgImage} style={styles.bgImageMainContainer}>
      <View style={styles.bgImageSubContainer}>
        <View style={styles.profileContainerImageAndName}>
          <View style={styles.profileContainerImageAndNameImageContainer}>
            <Image source={dpImage} style={styles.profileContainerImageAndNameImage} />
          </View>
          <View style={styles.profileContainerImageAndNameTextContainer}>
            <Text style={styles.profileContainerImageAndNameTextContainerTitleName}>Sachin Bhadoriya</Text>
            <Text style={styles.profileContainerImageAndNameTextContainerEmailName}>bhadoriyasachin33@gmail.com</Text>
          </View>
        </View>
        <ScrollView>
          <View style={styles.favouriteContainer}>
            <View style={styles.favouriteSubContainer}>
              <AntDesign name="hearto" color="#fff" size={20} />
              <Text style={styles.favouriteTitle}>Favourite</Text>
            </View>
            <AntDesign name="rightcircleo" color="#fff" size={22} />
          </View>
          <View style={styles.reviewContainer}>
            <View style={styles.reviewSubContainer}>
              <MaterialIcons name="reviews" color="#fff" size={20} />
              <Text style={styles.reviewTitle}>My Review</Text>
            </View>
            <AntDesign name="rightcircleo" color="#fff" size={22} />
          </View>
          <View style={styles.bottomBorderContainer}></View>
          <View style={styles.favouriteContainer}>
            <View style={styles.favouriteSubContainer}>
              <FontAwesome name="language" color="#fff" size={20} />
              <Text style={styles.favouriteTitle}>Language</Text>
            </View>
            <AntDesign name="rightcircleo" color="#fff" size={22} />
          </View>
          <View style={styles.reviewContainer}>
            <View style={styles.reviewSubContainer}>
              <SimpleLineIcons name="location-pin" color="#fff" size={20} />
              <Text style={styles.reviewTitle}>Location</Text>
            </View>
            <AntDesign name="rightcircleo" color="#fff" size={22} />
          </View>
          <View style={styles.bottomBorderContainer}></View>
          <View style={styles.favouriteContainer}>
            <View style={styles.favouriteSubContainer}>
              <Ionicons name="laptop-outline" color="#fff" size={20} />
              <Text style={styles.favouriteTitle}>Display</Text>
            </View>
            <AntDesign name="rightcircleo" color="#fff" size={22} />
          </View>
          <View style={styles.reviewContainer}>
            <Pressable style={styles.reviewSubContainer} onPress={() => navigation.navigate('Login')}>
              <MaterialIcons name="logout" color="#fff" size={20} />
              <Text style={styles.reviewTitle}>Log out</Text>
            </Pressable>
            <AntDesign name="rightcircleo" color="#fff" size={22} />
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  )
}

export default Profile

const styles = StyleSheet.create({
  bgImageMainContainer: {
    flex: 1,
    position: "relative"
  },
  bgImageSubContainer: {
    position: "absolute",
    flex: 1,
    top: 100,
    backgroundColor: "#ff7c62b6",
    height: "100%",
    left: 0,
    width: "100%",
    borderRadius: 30
  },
  profileContainerImageAndName: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    marginHorizontal: 20,
    paddingVertical: 20,
    borderColor: "#fff"
  },
  profileContainerImageAndNameImageContainer: {
    padding: 10
  },
  profileContainerImageAndNameImage: {
    width: 100,
    height: 100,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: "#fff",
    objectFit: "cover",
  },
  profileContainerImageAndNameTextContainer: {
    marginLeft: 5
  },
  profileContainerImageAndNameTextContainerTitleName: {
    color: "#fff",
    textTransform: "capitalize",
    fontFamily: "times new roman",
    fontSize: 18,
    fontWeight: "bold"
  },
  profileContainerImageAndNameTextContainerEmailName: {
    color: "#fff"
  },
  favouriteContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // marginVertical: 10,
    marginHorizontal: 30,
    marginTop: 20,
  },
  favouriteSubContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  favouriteTitle: {
    color: "#fff",
    marginLeft: 30,
    fontSize: 16
  },
  reviewContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 30,
    marginTop: 20,
    // borderBottomWidth: 1,
    paddingBottom: 25,
    // borderColor: "#fff"
  },
  reviewSubContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  reviewTitle: {
    color: "#fff",
    marginLeft: 30,
    fontSize: 16
  },
  bottomBorderContainer: {
    borderBottomWidth: 1,
    width: "90%",
    alignSelf: "center",
    borderColor: "#fff"
  },
})