import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TextInputProps,
  Pressable,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { colors } from '../../constants/colors';
import { fontFamilies, urbanistFontFamily } from '../../constants/typography';
import { spacing } from '../../constants/spacing';

export interface AppInputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  inputContainerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  secureTextEntry,
  containerStyle,
  inputStyle,
  inputContainerStyle,
  disabled = false,
  onFocus,
  onBlur,
  ...restProps
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isSecured = secureTextEntry && !isPasswordVisible;

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const borderColor = error
    ? colors.coral
    : isFocused
    ? colors.primaryViolet
    : colors.border;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View
        style={[
          styles.inputContainer,
          {
            borderColor,
            backgroundColor: disabled ? '#F1F5F9' : colors.surface,
          },
          inputContainerStyle,
        ]}
      >
        {leftIcon && <View style={styles.leftIconWrapper}>{leftIcon}</View>}

        <TextInput
          style={[
            styles.input,
            {
              color: disabled ? colors.secondaryText : colors.primaryText,
            },
            inputStyle,
          ]}
          placeholderTextColor="rgba(100, 116, 139, 0.65)"
          secureTextEntry={isSecured}
          editable={!disabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...restProps}
        />

        {secureTextEntry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isPasswordVisible ? 'Hide password' : 'Show password'}
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.rightIconWrapper}
          >
            {isPasswordVisible ? (
              <EyeOff size={20} color={colors.coral} />
            ) : (
              <Eye size={20} color={colors.secondaryText} />
            )}
          </Pressable>
        ) : rightIcon ? (
          <View style={styles.rightIconWrapper}>{rightIcon}</View>
        ) : null}
      </View>

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginBottom: spacing.md,
  },
  label: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.primaryText,
    marginBottom: spacing.xs + 2,
    letterSpacing: 0.2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 20, // Increased border radius
    minHeight: 58, // Increased height of input fields
    paddingHorizontal: spacing.lg,
  },
  input: {
    flex: 1,
    fontFamily: urbanistFontFamily, // Font Urbanist
    fontWeight: '500',
    fontSize: 16,
    paddingVertical: spacing.sm + 4,
  },
  leftIconWrapper: {
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIconWrapper: {
    marginLeft: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 16,
    color: colors.coral,
    marginTop: spacing.xs,
  },
  helperText: {
    fontFamily: urbanistFontFamily,
    fontSize: 13,
    lineHeight: 16,
    color: colors.secondaryText,
    marginTop: spacing.xs,
  },
});

export default AppInput;
