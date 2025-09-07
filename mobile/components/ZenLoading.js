import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function ZenLoading({ message = "Caricamento...", size = "large" }) {
    return (
        <View style={styles.container}>
            <ActivityIndicator size={size} color="#4ecdc4" />
            <Text style={styles.loadingText}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#87c7ffff',
        padding: 20,
    },
    loadingText: {
        marginTop: 15,
        fontSize: 16,
        color: '#2e4057',
        textAlign: 'center',
        fontWeight: '500',
    },
});
