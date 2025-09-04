import { Image, StyleSheet, Text, View, TextInput, Pressable, ScrollView, FlatList, Animated, Dimensions, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons';
import recepiData from '../data';
import Entypo from 'react-native-vector-icons/Entypo';
import { useRef, useState } from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const RecScreen = ({ route, navigation }) => {

    const { id } = route.params;
    const recipe = recepiData.find(item => item.id === id);

    const [review, setReview] = useState("")
    const [rate, setRate] = useState("")
    const [isRating, setIsRating] = useState(false)
    const [fillAllFields, setFillAllFields] = useState(false)

    const handleReview = () => {
        if (!review || !rate) {
            setFillAllFields(true)
            setTimeout(() => {
                setFillAllFields(false)
            }, 3000);
            return;
        }
        setIsRating(true)
        setTimeout(() => {
            console.log(review);
            console.log(rate);
            setReview("")
            setRate("")
            setIsRating(false)
        }, 3000);
    }

    return (
        <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={Platform.OS === "ios" ? "100" : "50"}>
            <ScrollView>
                <View style={styles.recContainer}>
                    <View style={styles.recHeadingContainer}>
                        <Pressable onPress={() => navigation.goBack()}>
                            <Ionicons name="arrow-undo-circle" color="#E23D28" size={35} />
                        </Pressable>
                        <View style={styles.topHeaderContainer}>
                            <Text style={styles.recHeader}>{recipe.title}</Text>
                            <View style={styles.cuisineContainer}>
                                <Text style={styles.cuisineHeading}>Cuisine : </Text>
                                <Text style={styles.cuisineText}>{recipe.cuisine}</Text>
                            </View>
                        </View>
                    </View>
                    <Image
                        style={styles.recImage}
                        source={{ uri: recipe.image }}
                    />
                    <View style={styles.desContainer}>
                        <Text style={styles.desHeading}>
                            Description :
                        </Text>
                        <Text style={styles.desText}>
                            {recipe.description}
                        </Text>
                    </View>
                    <View style={styles.ingredientContainer}>
                        <Text style={styles.ingredientsHead}>Ingredients :</Text>
                        <Text style={styles.ingredientDataTxt}>{recipe.ingredients.map((step) => `${step}`).join(", ")}</Text>
                    </View>
                    <View style={styles.stepsContainer}>
                        <Text style={styles.stepsHeading}>Steps :</Text>
                        {recipe.steps.map((step, index) => (
                            <Text key={index} style={styles.stepsDataTxt}>
                                {index + 1}. {step}
                            </Text>
                        ))}
                    </View>
                    <View style={styles.timingContainer}>
                        <View style={[styles.prepTimeContainer, {flexDirection: "row", alignItems: "center"}]}>
                            <MaterialIcons name="timer" color="#fff" size={20} />
                            <Text style={styles.prepTimeTxt}>Prep Time : {recipe.prepTime}</Text>
                        </View>
                        <View style={[styles.cookTimeContainer, {flexDirection: "row", alignItems: "center"}]}>
                            <MaterialIcons name="timer" color="#fff" size={20} />
                            <Text style={styles.cookTimeTxt}>Cook Time : {recipe.prepTime}</Text>
                        </View>
                    </View>
                    <View style={styles.reviewRateContainer}>
                        <View style={styles.reviewTxtContainer}>
                            <Entypo name="drop" color="white" size={20} />
                            <Text style={styles.reviewMainTxt}>
                                Drop your review and rate.
                            </Text>
                        </View>
                        <View style={styles.reviewRateSubContainer}>
                            <View>{fillAllFields ?
                                <View style={{ marginTop: 8, flexDirection: "row", alignItems: "center" }}>
                                    <Ionicons name="warning-outline" color="red" size={24} />
                                    <Text style={{ color: "red", fontWeight: "bold", fontFamily: "times new roman", marginLeft: 5 }}>please fill all the fields!</Text>
                                </View>
                                :
                                ""}</View>
                            <TextInput
                                style={styles.reviewInput}
                                placeholder='Review this Recipe'
                                multiline
                                value={review}
                                onChange={setReview}
                            />
                            <View style={styles.ratingContainer}>
                                <TextInput
                                    style={styles.ratingInput}
                                    placeholder='Rate this Recipe'
                                    keyboardType='numeric'
                                    value={rate}
                                    onChange={setRate}
                                />
                                <Pressable style={styles.ratingSubmitBtn} onPress={handleReview}>
                                    <Text style={styles.ratingSubmitBtnTxt}>{!isRating ? "Submit" : <ActivityIndicator color="#fff" />}</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                    <View style={styles.reviewContainer}>

                    </View>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default RecScreen

const styles = StyleSheet.create({
    recContainer: {
        marginHorizontal: 18,
    },
    recHeadingContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 15,
        marginHorizontal: 20,
    },
    recHeader: {
        fontSize: 18,
        fontWeight: "500",

    },
    recImage: {
        width: "100%",
        height: 180,
        resizeMode: "cover",
        borderRadius: 5,
    },
    desContainer: {
        marginHorizontal: 10,
        marginVertical: 15
    },
    desHeading: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#000",
        fontFamily: "times new roman"
    },
    desText: {
        fontSize: 14,
        color: "#6d6d6dff",
    },
    ingredientContainer: {
        backgroundColor: "#dadada",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderTopEndRadius: 20,
        borderBottomLeftRadius: 20,
        marginTop: 7
    },
    ingredientsHead: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#000",
        textTransform: "capitalize",
        fontFamily: "times new roman"
    },
    ingredientDataTxt: {
        fontSize: 13,
        fontFamily: "monospace",
        letterSpacing: -0.3,
        textTransform: "capitalize",
        color: "#6d6d6dff"
    },
    stepsContainer: {
        paddingVertical: 10,
        paddingHorizontal: 15,
    },
    stepsHeading: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#000",
        textTransform: "capitalize",
        fontFamily: "times new roman",
    },
    stepsDataTxt: {
        fontSize: 14,
        textTransform: "capitalize",
        color: "#6d6d6dff"
    },
    timingContainer: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        backgroundColor: "tomato",
        paddingVertical: 10,
        paddingHorizontal: 5,
        borderRadius: 50,
        marginTop: 5
    },
    prepTimeContainer: {

    },
    prepTimeTxt: {
        color: "#fff",
        marginLeft: 5
    },
    cookTimeContainer: {

    },
    cookTimeTxt: {
        color: "#fff",
        marginLeft: 5
    },
    cuisineContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    cuisineHeading: {
        fontSize: 16,
        fontFamily: "times new roman",
        fontWeight: "bold"
    },
    cuisineText: {
        fontSize: 16,
        fontFamily: "verdana"
    },
    topHeaderContainer: {
        marginLeft: 20,
    },
    reviewRateContainer: {
        marginTop: 30,
    },
    reviewRateSubContainer: {
        marginHorizontal: 20,
    },
    reviewTxtContainer: {
        backgroundColor: "tomato",
        borderRadius: 50,
        paddingHorizontal: 10,
        paddingVertical: 10,
        flexDirection: "row",
        alignItems: "center"
    },
    reviewMainTxt: {
        fontSize: 14,
        fontWeight: "bold",
        fontFamily: "times new roman",
        color: "white",
        marginLeft: 3
    },
    reviewInput: {
        borderWidth: 0.5,
        borderColor: "grey",
        width: "100%",
        borderWidth: 0.5,
        marginTop: 10,
        borderRadius: 50,
        alignSelf: "center",
        paddingHorizontal: 20,
    },
    ratingContainer: {
        flexDirection: "row",
        width: "100%",
        marginTop: 8,
        borderWidth: 0.5,
        borderRadius: 50,
        alignSelf: "center"
    },
    ratingInput: {
        width: "70%",
        paddingHorizontal: 20,
        fontSize: 13,
    },
    ratingSubmitBtn: {
        width: "30%",
        justifyContent: "center",
        alignItems: "center",
        borderTopRightRadius: 50,
        borderBottomRightRadius: 50,
        backgroundColor: "tomato",
    },
    ratingSubmitBtnTxt: {
        justifyContent: "center",
        color: "#ffffff",
        fontSize: 13,
    },
    reviewContainer: {
        marginTop: 15,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
    },
});