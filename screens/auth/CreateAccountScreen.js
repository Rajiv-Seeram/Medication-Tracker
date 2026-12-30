import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomButton from "../../components/CustomButton";
import TextInput from "../../components/TextInput";

export default function CreateAccountScreen({navigation}) {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.text}>Create An Account</Text>
                <View style={styles.authInput}>
                    <TextInput placeholder="Email Address" keyboardType="email-address" autoCapitalize="none" style={styles.inputField}/>
                    <TextInput placeholder="Password" secureTextEntry={true} style={styles.inputField} />
                </View>
                <CustomButton title="Sign Up" onPress={() => navigation.navigate("SignIn")} />
                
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
        paddingHorizontal: 24,
        paddingVertical: 32   
    },
    text: {
        fontSize: 36,
        marginBottom: 150,
        color: "#283618",
        fontFamily: "jua",
        marginTop: 90,
    },
    authInput: {
        width: '100%',
        gap: 20,
        marginBottom: 150,
    },
    inputField: {
        height: 50,
        color: "#F5F5F5",
    }
});