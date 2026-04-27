import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function AppleAuthButton() {
    return (
        <TouchableOpacity style={styles.appleButton}>
            <Ionicons name="logo-apple" size={18} color="#fff" />
            <Text style={styles.buttonText}>Sign in with Apple</Text>
        </TouchableOpacity>

    )
}

const styles = StyleSheet.create({
    appleButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#000",
        paddingVertical: 17,
        borderRadius: 12,
        gap: 4,
    },
    buttonText: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "600",
    },
}
)