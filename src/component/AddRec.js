import { StyleSheet, Text, TextInput, View, TouchableOpacity, ScrollView, Pressable, ActivityIndicator, Button, Image, KeyboardAvoidingView, Padding, Platform } from 'react-native';
import React, { useState } from 'react';
import RNPickerSelect from 'react-native-picker-select';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { launchCamera, launchImageLibrary } from "react-native-image-picker";


const AddRec = ({ navigation }) => {
  const [recipeName, setRecipeName] = useState("")
  const [description, setDescription] = useState("")
  const [ingredients, setIngredients] = useState("")
  const [steps, setSteps] = useState("")
  const [prepTime, setPrepTime] = useState("")
  const [cookTime, setCookTime] = useState("")
  const [cuisine, setCuisine] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [fillAllFields, setFillAllFields] = useState(true)
  const [photo, setPhoto] = useState(null);

  const handleAddRecipe = () => {
    if (!recipeName || !description || !ingredients || !steps || !cookTime || !cuisine || !photo) {
      setFillAllFields(false);
      setTimeout(() => {
        setFillAllFields(true)
      }, 5000);
      return;
    }
    setIsAdding(true);
    setTimeout(() => {
      console.log(recipeName);
      console.log(description);
      console.log(ingredients);
      console.log(steps);
      console.log(prepTime);
      console.log(cookTime);
      console.log(cuisine);
      console.log(photo);
      setRecipeName("")
      setDescription("")
      setIngredients("")
      setSteps("")
      setPrepTime("")
      setCookTime("")
      setCuisine("")
      setPhoto(null)
      setIsAdding(false);
    }, 3000);
  }


  const openGallery = () => {
    launchImageLibrary(
      {
        mediaType: "photo",
      },
      (response) => {
        if (!response.didCancel && !response.errorCode) {
          setPhoto(response.assets[0].uri);
        }
      }
    );
  };



  return (
    <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={Platform.OS === "ios" ? "100" : "50"} >
      <ScrollView>
        <View style={styles.container}>
          <View style={{flexDirection: "row", alignItems: "center"}}>
            <Pressable onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-undo-circle" color="#E23D28" size={35} />
            </Pressable>
            <Text style={styles.mainHeading}>Add Recipes</Text>
          </View>
          <View>
            <TextInput
              style={styles.textInputContainer}
              placeholder='Recipe Name'
              value={recipeName}
              onChangeText={setRecipeName}
            />
            <TextInput
              multiline
              numberOfLines={4}
              style={[styles.textInputContainer, styles.descriptionTextArea]}
              placeholder='Description'
              value={description}
              onChangeText={setDescription}
            />
            <TextInput
              multiline
              numberOfLines={2}
              style={styles.ingredientsTextArea}
              placeholder='Ingredients (comma separated)'
              value={ingredients}
              onChangeText={setIngredients}
            />
            <TextInput
              multiline
              numberOfLines={4}
              style={styles.descriptionTextArea}
              placeholder='Steps (comma separated)'
              value={steps}
              onChangeText={setSteps}
            />
            <TextInput
              style={styles.textInputContainer}
              placeholder='Prep time (minutes)'
              value={prepTime}
              onChangeText={setPrepTime}
              keyboardType="number-pad"
            />
            <TextInput
              style={styles.textInputContainer}
              placeholder='Cook time (minutes)'
              value={cookTime}
              onChangeText={setCookTime}
              keyboardType="number-pad"
            />
            <View style={styles.cuisineContainer}>
              <RNPickerSelect
                onValueChange={(value) => setCuisine(value)}
                value={cuisine}
                placeholder={{ label: "Select Cuisine", value: null }}
                items={[
                  { label: 'Indian', value: 'Indian' },
                  { label: 'Italian', value: 'Italian' },
                  { label: 'Indo-Chinese', value: 'Indo-Chinese' },
                  { label: 'Asian', value: 'Asian' },
                  { label: 'American', value: 'American' },
                  { label: 'Italian-American', value: 'Italian-American' },
                  { label: 'Other', value: 'Other' },
                ]}
              />
            </View>
            <Pressable style={styles.imageUploadingContainer} onPress={openGallery}>

              {photo ?
                <Image
                  source={{ uri: photo }}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                /> : <>
                  <MaterialIcons name="upload" color="#000" size={24} />
                  <Text>Upload Image</Text>
                </>
              }

            </Pressable>
            {!fillAllFields ?
              <View style={{ marginTop: 8, flexDirection: "row", alignItems: "center" }}>
                <Ionicons name="warning-outline" color="red" size={24} />
                <Text style={{ color: "red", fontWeight: "bold", fontFamily: "times new roman", marginLeft: 5 }}>please fill all the fields!</Text>
              </View>
              :
              ""
            }
            <Pressable style={styles.addRecipeBtn} onPress={handleAddRecipe}>
              <Text style={styles.addBtnText}>{!isAdding ? "Add" : <ActivityIndicator color="white" />}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default AddRec;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 30,
    marginVertical: 25,
  },
  mainHeading: {
    fontSize: 22,
    fontWeight: "600",
    fontFamily: "times new roman",
    // textAlign: "center",
    // marginBottom: 20,
    marginLeft: 20
  },
  textInputContainer: {
    borderWidth: 0.3,
    borderColor: "grey",
    paddingHorizontal: 10,
    paddingVertical: 16,
    marginTop: 20,
    borderRadius: 5,
  },
  descriptionTextArea: {
    borderWidth: 0.3,
    borderColor: "grey",
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginTop: 20,
    borderRadius: 5,
    height: 100,
    textAlignVertical: 'top',
  },
  ingredientsTextArea: {
    borderWidth: 0.3,
    borderColor: "grey",
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginTop: 20,
    borderRadius: 5,
    height: 60,
    textAlignVertical: 'top',
  },
  cuisineContainer: {
    borderWidth: 0.3,
    borderColor: "grey",
    paddingHorizontal: 4,
    marginTop: 20,
    borderRadius: 5
  },
  imageUploadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height: 150,
    marginTop: 20,
    borderRadius: 5,
    backgroundColor: "#e1e0e0ff",
    overflow: "hidden"
  },
  addRecipeBtn: {
    width: "100%",
    backgroundColor: "tomato",
    color: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginTop: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  addBtnText: {
    color: "#fff",
  },
})