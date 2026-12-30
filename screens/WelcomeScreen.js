import {StyleSheet, Text, View, Image, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomButton from "../components/CustomButton";

export default function WelcomeScreen({navigation}) {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Image source={require("../assets/images/miso.png")} style={styles.miso} />
                <Text style={styles.text}>Warm, cozy medication tracker,{"\n"}just for you.</Text>
                <Image source={require("../assets/images/Soup Logo.png")} style={styles.soup} />
                <View style={styles.buttonGroup}>
                    <CustomButton
                        title="Get Started"
                        onPress={() => navigation.navigate("CreateAccount")}
                        style={styles.button}
                    />
                    <CustomButton
                        title="I already have an account"
                        onPress={() => navigation.navigate("ViewMedications")}
                        style={styles.button}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FEFAE0',
    },
    content: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
        paddingVertical: 32,
        gap: 50,
    },
    miso: {
        width: '80%',
        maxWidth: 188,
        aspectRatio: 188 / 70,
        resizeMode: 'contain',
    },
    text: {
        fontFamily: "jua",
        textAlign: "center",
        fontSize: 17,
        lineHeight: 24,
        color: "#606C38",
    },
    soup: {
        width: '55%',
        maxWidth: 129,
        aspectRatio: 129 / 175,
        resizeMode: 'contain',
    },
    buttonGroup: {
        width: '100%',
        maxWidth: 360,
        alignItems: 'center',
        gap: 16,
    },
    button: {
        width: '100%',
        maxWidth: 340,
        paddingHorizontal: 16,
    },
});