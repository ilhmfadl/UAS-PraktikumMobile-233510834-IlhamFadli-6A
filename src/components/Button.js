import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOW } from '../constants/theme';

/**
 * ButtonPrimary — Reusable premium action button.
 * Variants: 'solid', 'outline', 'ghost'
 */
const ButtonPrimary = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'solid',
  size = 'md',
  leftIcon,
  style,
}) => {
  const isDisabled = disabled || loading;

  const containerStyles = [
    styles.base,
    styles[`size_${size}`],
    variant === 'solid' && styles.solid,
    variant === 'outline' && styles.outline,
    variant === 'ghost' && styles.ghost,
    isDisabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.label,
    styles[`labelSize_${size}`],
    variant === 'solid' && styles.labelSolid,
    variant === 'outline' && styles.labelOutline,
    variant === 'ghost' && styles.labelGhost,
  ];

  return (
    <TouchableOpacity
      style={containerStyles}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'solid' ? COLORS.textWhite : COLORS.primary}
          size="small"
        />
      ) : (
        <View style={styles.inner}>
          {leftIcon && <View style={styles.iconWrap}>{leftIcon}</View>}
          <Text style={textStyles}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  // Sizes
  size_sm: { height: 40 },
  size_md: { height: 54 },
  size_lg: { height: 60 },

  // Solid (primary)
  solid: {
    backgroundColor: COLORS.primary,
    ...SHADOW.strong,
  },
  // Outline
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  // Ghost (danger/logout)
  ghost: {
    backgroundColor: '#FEF2F2',
    borderWidth: 0,
  },

  disabled: { opacity: 0.45 },

  inner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    marginRight: 8,
  },

  // Labels
  label: {
    fontWeight: FONTS.bold,
    letterSpacing: 0.3,
  },
  labelSize_sm: { fontSize: FONTS.sm },
  labelSize_md: { fontSize: FONTS.base },
  labelSize_lg: { fontSize: FONTS.md },

  labelSolid: { color: COLORS.textWhite },
  labelOutline: { color: COLORS.primary },
  labelGhost: { color: COLORS.danger },
});

export default ButtonPrimary;
