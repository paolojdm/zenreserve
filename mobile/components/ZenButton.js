import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function ZenButton({ 
    title, 
    onPress, 
    style, 
    textStyle, 
    loading = false, 
    disabled = false, 
    variant = 'primary' 
}) {
    
    const getButtonStyle = () => {
        let baseStyle = [styles.button];
        
        if (variant === 'primary') {
            baseStyle.push(styles.primaryButton);
        } else if (variant === 'secondary') {
            baseStyle.push(styles.secondaryButton);
        } else if (variant === 'outline') {
            baseStyle.push(styles.outlineButton);
        }
        
        if (disabled || loading) {
            baseStyle.push(styles.disabledButton);
        }
        
        if (style) {
            baseStyle.push(style);
        }
        
        return baseStyle;
    };

    const getTextStyle = () => {
        let baseStyle = [styles.buttonText];
        
        if (variant === 'primary') {
            baseStyle.push(styles.primaryText);
        } else if (variant === 'secondary') {
            baseStyle.push(styles.secondaryText);
        } else if (variant === 'outline') {
            baseStyle.push(styles.outlineText);
        }
        
        if (textStyle) {
            baseStyle.push(textStyle);
        }
        
        return baseStyle;
    };

    return (
        <TouchableOpacity 
            style={getButtonStyle()}
            onPress={onPress}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color="#fff" />
            ) : (
                <Text style={getTextStyle()}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    primaryButton: {
        backgroundColor: '#4ecdc4',
    },
    secondaryButton: {
        backgroundColor: '#e98d16ff',
    },
    outlineButton: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: '#4ecdc4',
    },
    disabledButton: {
        backgroundColor: '#a0a0a0',
        opacity: 0.6,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    primaryText: {
        color: '#fff',
    },
    secondaryText: {
        color: '#2e4057',
    },
    outlineText: {
        color: '#4ecdc4',
    },
});
