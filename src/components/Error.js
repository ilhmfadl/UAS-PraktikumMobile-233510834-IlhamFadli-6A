import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ButtonPrimary from './Button';
import { WifiOff } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS } from '../constants/theme';

/**
 * ErrorState - Shown when API calls fail or network is unavailable.
 */
const ErrorState = ({
  title = 'Koneksi Bermasalah',
  subtitle = 'Periksa koneksi internet Anda dan coba lagi.',
  onRetry,
  isRetrying = false,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <WifiOff size={40} color={COLORS.accent} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {onRetry && (
        <ButtonPrimary
          title="Coba Lagi"
          onPress={onRetry}
          loading={isRetrying}
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
    backgroundColor: COLORS.bg,
  },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.pill,
    backgroundColor: '#FFF7ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  title: {
    fontSize: FONTS.md,
    fontWeight: FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 28,
  },
  button: {
    width: 180,
  },
});

export default ErrorState;
