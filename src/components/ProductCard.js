import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Heart, Star } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS, SHADOW } from '../constants/theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // 2-column grid

/**
 * ProductCard — Premium 2-column grid card with wishlist toggle,
 * discount badge, and star rating display.
 */
const ProductCard = ({ product, onPress }) => {
  const { toggleWishlist, isWishlisted } = useAuth();
  const wishlisted = isWishlisted(product.id);

  // Format price to IDR-style display
  const formatPrice = (price) =>
    '$' + price?.toLocaleString('en-US', { minimumFractionDigits: 0 });

  const originalPrice = product.discountPercentage > 0
    ? (product.price / (1 - product.discountPercentage / 100))
    : null;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.88}
    >
      {/* Image Section */}
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Gradient overlay for bottom text legibility */}
        <View style={styles.imageOverlay} />

        {/* Wishlist button */}
        <TouchableOpacity
          style={[styles.heartBtn, wishlisted && styles.heartBtnActive]}
          onPress={() => toggleWishlist(product)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          activeOpacity={0.8}
        >
          <Heart
            size={15}
            color={wishlisted ? COLORS.textWhite : COLORS.textSecondary}
            fill={wishlisted ? COLORS.textWhite : 'transparent'}
          />
        </TouchableOpacity>

        {/* Discount badge */}
        {product.discountPercentage > 5 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              -{Math.round(product.discountPercentage)}%
            </Text>
          </View>
        )}
      </View>

      {/* Info Section */}
      <View style={styles.info}>
        <Text style={styles.category} numberOfLines={1}>
          {product.category}
        </Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.title}
        </Text>

        {/* Rating row */}
        <View style={styles.ratingRow}>
          <Star size={11} color={COLORS.warning} fill={COLORS.warning} />
          <Text style={styles.ratingText}>{product.rating?.toFixed(1)}</Text>
        </View>

        {/* Price */}
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          {originalPrice && (
            <Text style={styles.originalPrice}>{formatPrice(originalPrice)}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    marginBottom: 16,
    ...SHADOW.card,
    overflow: 'hidden',
  },

  // Image
  imageWrap: {
    width: '100%',
    height: CARD_WIDTH * 0.95,
    backgroundColor: '#F0EFFE',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: 'transparent',
  },

  // Heart button
  heartBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  heartBtnActive: {
    backgroundColor: COLORS.wishlist,
  },

  // Discount badge
  discountBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  discountText: {
    color: COLORS.textWhite,
    fontSize: 10,
    fontWeight: FONTS.black,
    letterSpacing: 0.3,
  },

  // Info
  info: {
    padding: 12,
  },
  category: {
    fontSize: 10,
    fontWeight: FONTS.bold,
    color: COLORS.primaryLight,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  name: {
    fontSize: 13,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
    lineHeight: 18,
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 4,
  },
  ratingText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: FONTS.semibold,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  price: {
    fontSize: FONTS.base,
    fontWeight: FONTS.extrabold,
    color: COLORS.textPrimary,
  },
  originalPrice: {
    fontSize: 11,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
  },
});

export default ProductCard;
