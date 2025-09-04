import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import recepiData from '../data'
import { useNavigation } from '@react-navigation/native';

const RecCard = () => {
    const navigation = useNavigation();
    return (
        <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
            {recepiData.map((i, index) => (
                <Pressable onPress={() => navigation.navigate('RecScreen', { id: i.id })}>
                    <View key={index} style={styles.mainCardContainer}>
                        <Image
                            style={styles.recImage}
                            source={{
                                uri: i.image
                            }} />
                        <View style={styles.recDataContainer}>
                            <View style={styles.resHeadingContainer}>
                                <Text style={styles.recTitle}>{i.title}</Text>
                                <View style={styles.resStar}>
                                    <Text>{i.rating}</Text>
                                    <AntDesign name="star" color="#E23D28" size={24} />
                                </View>
                            </View>
                            <Text>{i.description}</Text>
                        </View>
                    </View>
                </Pressable>
            ))}
        </ScrollView>
    )
}

export default RecCard

const styles = StyleSheet.create({
    mainCardContainer: {
        height: 220,
        borderColor: "grey",
        borderWidth: 0.3,
        borderRadius: 10,
        overflow: "hidden",
        marginVertical: 10,
        marginHorizontal: 25,
    },
    recImage: {
        width: "100%",
        height: 120,
        objectFit: "cover",
    },
    recDataContainer: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 15,
    },
    resHeadingContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    recTitle: {
        fontSize: 20,
        fontWeight: 500,
    },
    resStar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
    }
})