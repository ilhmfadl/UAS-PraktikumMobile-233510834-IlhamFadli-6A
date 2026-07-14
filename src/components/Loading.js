import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOW } from '../constants/theme';

/**
 * Loading - Full-screen loading overlay with branded spinner.
 */
const Loading = ({ message = 'Memuat...', overlay = false }) => {
  return (
    <View style={[styles.container, overlay && styles.overlay]}>
      <View style={styles.box}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        {message ? <Text style={styles.message}>{message}</Text> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.bg,
  },
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(248, 247, 255, 0.92)',
    zIndex: 999,
  },
  box: {
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    paddingVertical: 32,
    paddingHorizontal: 44,
    borderRadius: RADIUS.xl,
    ...SHADOW.card,
  },
  message: {
    marginTop: 16,
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    fontWeight: FONTS.semibold,
  },
});

export default Loading;
