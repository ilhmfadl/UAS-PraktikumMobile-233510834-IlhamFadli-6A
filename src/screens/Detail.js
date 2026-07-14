import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Heart, Star, ShoppingCart, Share2 } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS, SHADOW } from '../constants/theme';

const { width, height } = Dimensions.get('window');
const IMAGE_HEIGHT = height * 0.42;

const DetailScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const { toggleWishlist, isWishlisted } = useAuth();
  const [selectedImage, setSelectedImage] = useState(
    product.thumbnail || (product.images && product.images[0])
  );

  const wishlisted = isWishlisted(product.id);

  // Star rating renderer
  const renderStars = (rating) => {
    const filled = Math.round(rating);
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        color={i < filled ? COLORS.warning : COLORS.border}
        fill={i < filled ? COLORS.warning : 'transparent'}
        style={{ marginRight: 2 }}
      />
    ));
  };

  // Stock pill
  const stockStatus = () => {
    if (!product.stock || product.stock === 0)
      return { label: 'Habis', color: COLORS.danger, bg: '#FEE2E2' };
    if (product.stock <= 10)
      return { label: `Sisa ${product.stock}`, color: COLORS.warning, bg: '#FEF3C7' };
    return { label: 'Tersedia', color: COLORS.success, bg: '#D1FAE5' };
  };
  const stock = stockStatus();

  const originalPrice = product.discountPercentage > 0
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Full-bleed image with overlaid controls */}
      <View style={styles.imageSection}>
        <Image
          source={{ uri: selectedImage }}
          style={styles.mainImage}
          resizeMode="cover"
        />

        {/* Dark gradient overlay at top */}
        <View style={styles.topGradient} />

        {/* Controls: back + wishlist */}
        <SafeAreaView edges={['top']} style={styles.navOverlay}>
          <TouchableOpacity style={styles.navBtn} onPress={() => navigation.goBack()}>
            <ArrowLeft size={20} color={COLORS.textWhite} />
          </TouchableOpacity>
          <View style={styles.navRight}>
            <TouchableOpacity
              style={[styles.navBtn, wishlisted && styles.navBtnActive]}
              onPress={() => toggleWishlist(product)}
            >
              <Heart
                size={18}
                color={wishlisted ? COLORS.textWhite : COLORS.textWhite}
                fill={wishlisted ? COLORS.textWhite : 'transparent'}
              />
            </TouchableOpacity>
          </View>
        </SafeAreaView>

        {/* Thumbnail strip */}
        {product.images && product.images.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.thumbRow}
          >
            {product.images.map((img, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setSelectedImage(img)}
                style={[styles.thumb, selectedImage === img && styles.thumbActive]}
                activeOpacity={0.8}
              >
                <Image source={{ uri: img }} style={styles.thumbImage} resizeMode="cover" />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Scrollable content panel */}
      <ScrollView
        style={styles.panel}
        contentContainerStyle={styles.panelContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Pill strip: Category + Stock */}
        <View style={styles.pillRow}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryPillText}>{product.category}</Text>
          </View>
          <View style={[styles.stockPill, { backgroundColor: stock.bg }]}>
            <Text style={[styles.stockPillText, { color: stock.color }]}>
              {stock.label}
            </Text>
          </View>
          {product.discountPercentage > 0 && (
            <View style={styles.discountPill}>
              <Text style={styles.discountPillText}>
                -{Math.round(product.discountPercentage)}% OFF
              </Text>
            </View>
          )}
        </View>

        {/* Product name */}
        <Text style={styles.productName}>{product.title}</Text>

        {/* Brand */}
        {product.brand && (
          <Text style={styles.brand}>oleh {product.brand}</Text>
        )}

        {/* Rating row */}
        <View style={styles.ratingRow}>
          <View style={styles.stars}>{renderStars(product.rating)}</View>
          <Text style={styles.ratingVal}>{product.rating?.toFixed(1)}</Text>
          <Text style={styles.ratingTotal}>/5.0</Text>
        </View>

        {/* Price block */}
        <View style={styles.priceBlock}>
          <Text style={styles.price}>
            ${product.price?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
          {originalPrice && (
            <Text style={styles.originalPrice}>${originalPrice}</Text>
          )}
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Description */}
        <Text style={styles.sectionLabel}>Deskripsi Produk</Text>
        <Text style={styles.description}>{product.description}</Text>

        {/* Info grid */}
        <Text style={styles.sectionLabel}>Spesifikasi</Text>
        <View style={styles.infoGrid}>
          <InfoCard label="Stok" value={`${product.stock} unit`} />
          <InfoCard label="Brand" value={product.brand || 'N/A'} />
          <InfoCard label="Kategori" value={product.category} />
          <InfoCard label="Rating" value={`${product.rating} / 5`} />
        </View>

        {/* Spacer for bottom bar */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Sticky bottom bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomLeft}>
          <Text style={styles.bottomPriceLabel}>Harga</Text>
          <Text style={styles.bottomPrice}>
            ${product.price?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.addBtn, wishlisted && styles.addBtnActive]}
          onPress={() => toggleWishlist(product)}
          activeOpacity={0.85}
        >
          <Heart
            size={18}
            color={COLORS.textWhite}
            fill={wishlisted ? COLORS.textWhite : 'transparent'}
            style={{ marginRight: 8 }}
          />
          <Text style={styles.addBtnText}>
            {wishlisted ? 'Tersimpan' : 'Simpan Wishlist'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Small info card for specifications
const InfoCard = ({ label, value }) => (
  <View style={styles.infoCard}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue} numberOfLines={2}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
  },

  // Full-bleed image
  imageSection: {
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  mainImage: {
    width,
    height: IMAGE_HEIGHT,
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: 'rgba(15,10,30,0.45)',
  },

  // Nav overlay
  navOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  navRight: {
    flexDirection: 'row',
    gap: 10,
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  navBtnActive: {
    backgroundColor: COLORS.wishlist,
    borderColor: COLORS.wishlist,
  },

  // Thumbnail strip
  thumbRow: {
    position: 'absolute',
    bottom: 14,
    left: 0,
    paddingHorizontal: 16,
    gap: 8,
    flexDirection: 'row',
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  thumbActive: {
    borderColor: COLORS.primary,
    borderWidth: 2.5,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },

  // Panel
  panel: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
  },
  panelContent: {
    padding: 24,
  },

  // Pill row
  pillRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 14,
  },
  categoryPill: {
    backgroundColor: COLORS.primaryBg,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  categoryPillText: {
    fontSize: FONTS.xs,
    color: COLORS.primary,
    fontWeight: FONTS.bold,
    textTransform: 'capitalize',
  },
  stockPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  stockPillText: {
    fontSize: FONTS.xs,
    fontWeight: FONTS.bold,
  },
  discountPill: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  discountPillText: {
    fontSize: FONTS.xs,
    color: COLORS.textWhite,
    fontWeight: FONTS.black,
  },

  // Name, brand, rating
  productName: {
    fontSize: FONTS.xxl,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
    lineHeight: 34,
    marginBottom: 6,
  },
  brand: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  stars: { flexDirection: 'row', marginRight: 8 },
  ratingVal: {
    fontSize: FONTS.base,
    fontWeight: FONTS.bold,
    color: COLORS.textPrimary,
  },
  ratingTotal: {
    fontSize: FONTS.sm,
    color: COLORS.textMuted,
    marginLeft: 2,
  },

  // Price
  priceBlock: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
    marginBottom: 22,
  },
  price: {
    fontSize: FONTS.xxxl,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
  },
  originalPrice: {
    fontSize: FONTS.md,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: COLORS.separator,
    marginBottom: 20,
  },

  // Sections
  sectionLabel: {
    fontSize: FONTS.sm,
    fontWeight: FONTS.bold,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  description: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: 24,
  },

  // Info grid
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoCard: {
    width: '46%',
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: FONTS.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: FONTS.sm,
    color: COLORS.textPrimary,
    fontWeight: FONTS.bold,
    textTransform: 'capitalize',
  },

  // Bottom sticky bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 28,
    backgroundColor: COLORS.bgCard,
    borderTopWidth: 1,
    borderTopColor: COLORS.separator,
    ...SHADOW.soft,
  },
  bottomLeft: {
    marginRight: 16,
  },
  bottomPriceLabel: {
    fontSize: FONTS.xs,
    color: COLORS.textMuted,
    fontWeight: FONTS.semibold,
  },
  bottomPrice: {
    fontSize: FONTS.lg,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
  },
  addBtn: {
    flex: 1,
    height: 52,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.strong,
  },
  addBtnActive: {
    backgroundColor: COLORS.wishlist,
  },
  addBtnText: {
    fontSize: FONTS.base,
    fontWeight: FONTS.bold,
    color: COLORS.textWhite,
  },
});

export default DetailScreen;
