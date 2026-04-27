import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function GoogleAuthButton() {
    return (
        <TouchableOpacity style={styles.googleButton}>
            <Ionicons name="logo-google" size={18} color="#fff" />
            <Text style={styles.buttonText}>Sign in with Google</Text>
        </TouchableOpacity>

    )
}

const styles = StyleSheet.create({
    googleButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#4285F4",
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