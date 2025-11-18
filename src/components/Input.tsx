import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * Input Component - Styled text input with label, error states, and icons
 */

export type InputVariant = 'default' | 'filled' | 'outline';

interface InputProps extends TextInputProps {
  /** Input label */
  label?: string;
  /** Error message to display */
  error?: string;
  /** Helper text below input */
  helperText?: string;
  /** Icon name from Ionicons */
  icon?: keyof typeof Ionicons.glyphMap;
  /** Input variant style */
  variant?: InputVariant;
  /** Container style */
  containerStyle?: ViewStyle;
  /** Is input required */
  required?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  icon,
  variant = 'default',
  containerStyle,
  required = false,
  style,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const inputContainerStyle = [
    styles.inputContainer,
    styles[`${variant}Container` as keyof typeof styles],
    isFocused && styles.focused,
    error && styles.errorContainer,
    icon && styles.withIcon,
  ];

  const inputStyle = [
    styles.input,
    styles[`${variant}Input` as keyof typeof styles],
    style,
  ];

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      )}

      <View style={inputContainerStyle}>
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={error ? '#FF3B30' : isFocused ? '#007AFF' : '#8E8E93'}
            style={styles.icon}
          />
        )}
        <TextInput
          style={inputStyle}
          placeholderTextColor="#8E8E93"
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}
      {!error && helperText && <Text style={styles.helperText}>{helperText}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3C3C43',
    marginBottom: 8,
  },
  required: {
    color: '#FF3B30',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#3C3C43',
  },
  icon: {
    marginRight: 8,
  },
  withIcon: {
    paddingLeft: 12,
  },

  // Variant: Default
  defaultContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  defaultInput: {},

  // Variant: Filled
  filledContainer: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  filledInput: {},

  // Variant: Outline
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  outlineInput: {},

  // States
  focused: {
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  errorContainer: {
    borderColor: '#FF3B30',
  },
  errorText: {
    fontSize: 12,
    color: '#FF3B30',
    marginTop: 4,
  },
  helperText: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
  },
});

// Usage examples:
// <Input label="Email" icon="mail" placeholder="Enter email" />
// <Input label="Password" icon="lock-closed" secureTextEntry required />
// <Input variant="filled" error="This field is required" />
