import {StyleSheet, Text, TouchableOpacity} from 'react-native';

export default function CustomButton({
    onPress,
    title,
    style,
    textStyle,
    disabled = false,
    ...touchableProps
}) {
    return (
        <TouchableOpacity
            {...touchableProps}
            style={[styles.button, style, disabled && styles.disabled]}
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityState={{ disabled }}
        >
            <Text style={[styles.buttonText, textStyle, styles.fixedFont]}>{title}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        backgroundColor: "#606C38",
        borderRadius: 15,
        paddingLeft: 50,
        paddingRight: 50,
        paddingTop: 13,
        paddingBottom: 13,
        borderBottomColor: "#4d5040",
        borderBottomWidth: 4,
    },
    buttonText: {
        color: "#F5F5F5",
        fontSize: 19,
        textAlign: 'center',
    },
    fixedFont: {
        fontFamily: "jua",
    },
    disabled: {
        opacity: 0.5,
    },
});
