import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, TextInput, View, Image, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState } from 'react'
import bgImage from "../image/bg.png"
import googleImg from "../image/google.png"
import logo from "../image/logo.png"
import Ionicons from 'react-native-vector-icons/Ionicons';

const Signup = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const [fillField, setFillField] = useState(false);

  const handleLogin = () => {
    if (!username || !password || !email || !contact) {
      setFillField(true);
      setTimeout(() => {
        setFillField(false)
      }, 5000);
      return;
    }
    setIsLogin(true);
    setTimeout(() => {
      console.log(email);
      console.log(contact);
      console.log(username);
      console.log(password);
      setEmail("")
      setContact("")
      setUsername("")
      setPassword("")
      setIsLogin(false);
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
              value={email}
              onChangeText={setEmail}
              style={styles.inputContainer}
              placeholder='Email Id'
            />
            <TextInput
              value={contact}
              onChangeText={setContact}
              style={styles.inputContainer}
              placeholder='Contact Number'
              keyboardType='numeric'
            />
            <TextInput
              value={username}
              onChangeText={setUsername}
              style={styles.inputContainer}
              placeholder='Username'
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              style={styles.inputContainer}
              placeholder='Password'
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
              <Text style={styles.loginBtnTxt}>{!isLogin ? "Signup" : <>
                <ActivityIndicator color="white" />
              </>}</Text>
            </Pressable>
          </View>
          <View style={styles.borderLineBtwBtnsMainContainer}>
            <View style={styles.borderLineBtwBtnsBorderContainer}></View>
            <View style={styles.borderLineBtwBtnsOrMainContainer}>
              <Text style={styles.borderLineBtwBtnsOrTextContainer}>Or</Text>
            </View>
          </View>
          <Pressable style={styles.signInGoogleBtnContainer} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.signInGoogleTextContainer}> Already have an account -: </Text>
            <Text style={{ color: "tomato", fontFamily: "times new roman", fontWeight: "bold" }}> Login</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  )
}

export default Signup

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
    // marginLeft: 5,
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