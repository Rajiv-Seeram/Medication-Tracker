import {StyleSheet, TextInput} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const TextInputComponent = ({
    placeholder,
    value,
    onChangeText,
    style,
    textStyle,
    ...inputProps
    
}) => (
    <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
            <TextInput
                style={[styles.input, style, textStyle, styles.textStyle]}
                placeholder={placeholder}
                placeholderTextColor="#F5F5F5"
                value={value}
                onChangeText={onChangeText}
                {...inputProps}
            />
        </SafeAreaView>
    </SafeAreaProvider>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 13,
        backgroundColor: "#606C38",
    },
    input: {
        height: 40,
        width: 320,
        // borderColor: 'gray',
        // borderWidth: 1,
        paddingHorizontal: 10,
    },
    textStyle: {
        fontFamily: "jua",
        fontSize: 20,
    },
});

export default TextInputComponent;