import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  Text,
  Pressable,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { colors } from '../../constants/colors';
import { fontFamilies } from '../../constants/typography';
import { borderRadius, spacing } from '../../constants/spacing';

export interface OTPInputProps {
  length?: number;
  value: string;
  onChangeOTP: (otp: string) => void;
  error?: string;
  style?: StyleProp<ViewStyle>;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  value,
  onChangeOTP,
  error,
  style,
}) => {
  const inputRefs = useRef<Array<any>>([]);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const digits = Array.from({ length }).map((_, index) => value[index] || '');

  const handleChangeText = (text: string, index: number) => {
    // Handle paste of multiple digits
    if (text.length > 1) {
      const cleanText = text.replace(/[^0-9]/g, '').slice(0, length);
      onChangeOTP(cleanText);
      const nextIndex = Math.min(cleanText.length, length - 1);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    const cleanChar = text.replace(/[^0-9]/g, '');
    const newDigits = [...digits];
    newDigits[index] = cleanChar;
    const newOtp = newDigits.join('');
    onChangeOTP(newOtp);

    if (cleanChar && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
        const newDigits = [...digits];
        newDigits[index - 1] = '';
        onChangeOTP(newDigits.join(''));
      }
    }
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.cellsRow}>
        {Array.from({ length }).map((_, index) => {
          const isFocused = focusedIndex === index;
          const isFilled = !!digits[index];
          const hasError = !!error;

          const borderColor = hasError
            ? colors.coral
            : isFocused
            ? colors.primaryViolet
            : isFilled
            ? colors.primaryViolet
            : colors.border;

          return (
            <Pressable
              key={`otp-cell-${index}`}
              onPress={() => inputRefs.current[index]?.focus()}
              style={[
                styles.cell,
                {
                  borderColor,
                  backgroundColor: isFocused ? '#FFFFFF' : colors.surface,
                },
                isFocused && styles.cellFocused,
              ]}
            >
              <TextInput
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                value={digits[index]}
                onChangeText={(text) => handleChangeText(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex(-1)}
                keyboardType="number-pad"
                maxLength={index === 0 ? length : 1}
                selectTextOnFocus
                style={styles.cellText}
              />
            </Pressable>
          );
        })}
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  cellsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    width: '100%',
  },
  cell: {
    width: 48,
    height: 56,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellFocused: {
    shadowColor: colors.primaryViolet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  cellText: {
    fontFamily: fontFamilies.bold,
    fontSize: 22,
    color: colors.primaryText,
    textAlign: 'center',
    width: '100%',
    height: '100%',
  },
  errorText: {
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    color: colors.coral,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});

export default OTPInput;

