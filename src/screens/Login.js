import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, TextInput, View, Image, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'
import bgImage from "../image/bg.png"
import googleImg from "../image/google.png"
import logo from "../image/logo.png"
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Login = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const [fillField, setFillField] = useState(false);

  const handleLogin = () => {
    if (!username || !password) {
      setFillField(true);
      setTimeout(() => {
        setFillField(false)
      }, 5000);
      return;
    }
    setIsLogin(true);
    setTimeout(() => {
      console.log(username);
      console.log(password);
      setUsername("")
      setPassword("")
      setIsLogin(false);
      navigation.replace("BottomTabs");
    }, 3000);
  }

  return (
    <ImageBackground source={bgImage} resizeMode="cover" style={styles.container}>
      <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={Platform.OS === "ios" ? "100" : "0"} style={{ flex: 1, backgroundColor: "#c3c3c357", justifyContent: "center" }}>
        <Text style={styles.faqTxt}>FAQ</Text>
        <View style={styles.mainContainer}>
          <View style={styles.logoContainer}>
            <Image source={logo} style={styles.logoImage} />
          </View>
          <View style={styles.formContainer}>
            <TextInput
              value={username}
              onChange={setUsername}
              style={styles.inputContainer}
              placeholder='Enter your username'
            />
            <TextInput
              value={password}
              onChange={setPassword}
              style={styles.inputContainer}
              placeholder='Enter your password'
              secureTextEntry
            />
            <View>{fillField ?
              <View style={{ marginTop: 8, flexDirection: "row", alignItems: "center" }}>
                <Ionicons name="warning-outline" color="red" size={24} />
                <Text style={{ color: "red", fontWeight: "bold", fontFamily: "times new roman", marginLeft: 5 }}>please fill all the fields!</Text>
              </View>
              :
              ""}</View>
            <Pressable style={styles.loginBtnContainer} onPress={handleLogin}>
              <View style={styles.loginBtnTxt}>{!isLogin ? <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                <Ionicons name="log-in-outline" color="#fff" size={22} />
                <Text style={[styles.loginBtnTxt, { marginLeft: 5 }]}>Login</Text>
              </View> : <>
                <ActivityIndicator color="white" />
              </>}</View>
            </Pressable>
          </View>
          <View style={styles.borderLineBtwBtnsMainContainer}>
            <View style={styles.borderLineBtwBtnsBorderContainer}></View>
            <View style={styles.borderLineBtwBtnsOrMainContainer}>
              <Text style={styles.borderLineBtwBtnsOrTextContainer}>Or</Text>
            </View>
          </View>
          <Pressable style={styles.signInGoogleBtnContainer}>
            <Image
              source={googleImg}
              style={styles.signInGoogleImageContainer}
            />
            <Text style={styles.signInGoogleTextContainer}> Sign in with Google</Text>
          </Pressable>
          <Pressable style={styles.signInGoogleBtnContainer} onPress={() => navigation.navigate("Signup")}>
            <MaterialCommunityIcons name="account" color="tomato" size={20} />
            <Text style={styles.signInGoogleTextContainer}>Signup</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  mainContainer: {
    width: "80%",
    alignSelf: "center",
    borderRadius: 10,
    // paddingTop: 10,
    paddingBottom: 30,
  },
  formContainer: {
    paddingHorizontal: 15,
  },
  inputContainer: {
    borderBottomWidth: 2,
    borderColor: "tomato",
    marginTop: 10,
  },
  faqTxt: {
    position: "absolute",
    top: 150,
    right: -8,
    backgroundColor: "tomato",
    color: "white",
    paddingRight: 25,
    paddingLeft: 18,
    paddingVertical: 7,
    borderRadius: 10,
    fontFamily: "times new roman"
  },
  loginBtnContainer: {
    backgroundColor: "tomato",
    borderWidth: 1,
    paddingHorizontal: 20,
    borderColor: "tomato",
    borderRadius: 7,
    marginTop: 10,
    paddingVertical: 10,
    elevation: 5,
    shadowColor: "#000"
  },
  loginBtnTxt: {
    color: "white",
    textAlign: "center",
    fontSize: 16
  },
  borderLineBtwBtnsMainContainer: {
    marginTop: 20,
    position: "relative"
  },
  borderLineBtwBtnsBorderContainer: {
    borderBottomWidth: 1
  },
  borderLineBtwBtnsOrMainContainer: {
    position: "absolute",
    top: "50%",
    backgroundColor: "white",
    left: "50%",
    transform: "translate(-50%, -50%)",
    borderRadius: 50
  },
  borderLineBtwBtnsOrTextContainer: {
    backgroundColor: "#c3c3c357",
    padding: 5,
    borderRadius: 50
  },
  signInGoogleBtnContainer: {
    width: "90%",
    backgroundColor: "white",
    alignSelf: "center",
    borderRadius: 7,
    marginTop: 25,
    paddingVertical: 10,
    elevation: 5,
    shadowColor: "#000",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  signInGoogleImageContainer: {
    width: 15,
    height: 15
  },
  signInGoogleTextContainer: {
    color: "black",
    textAlign: "center",
    marginLeft: 5,
    fontFamily: "times new roman",
    fontWeight: "bold"
  },
  logoContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 30
  },
  logoImage: {
    width: 180,
    height: 180,
    objectFit: "cover",
    alignSelf: "center"
  },
})