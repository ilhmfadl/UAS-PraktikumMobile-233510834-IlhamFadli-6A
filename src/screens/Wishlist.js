import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/Empty';
import { Trash2, Heart, Star, ArrowRight } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS, SHADOW } from '../constants/theme';

const WishlistScreen = ({ navigation }) => {
  const { wishlist, removeFromWishlist } = useAuth();

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('HomeStack', {
          screen: 'Detail',
          params: { product: item },
        })
      }
      activeOpacity={0.88}
    >
      {/* Thumbnail */}
      <View style={styles.thumbWrap}>
        <Image source={{ uri: item.thumbnail }} style={styles.thumb} resizeMode="cover" />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.ratingRow}>
          <Star size={11} color={COLORS.warning} fill={COLORS.warning} />
          <Text style={styles.ratingText}>{item.rating?.toFixed(1)}</Text>
        </View>
        <Text style={styles.price}>
          ${item.price?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => removeFromWishlist(item.id)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Trash2 size={17} color={COLORS.danger} />
        </TouchableOpacity>
        <ArrowRight size={16} color={COLORS.textMuted} style={{ marginTop: 8 }} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Wishlist</Text>
          <Text style={styles.headerSub}>
            {wishlist.length} item tersimpan
          </Text>
        </View>
        <View style={styles.headerBadge}>
          <Heart size={18} color={COLORS.wishlist} fill={wishlist.length > 0 ? COLORS.wishlist : 'transparent'} />
        </View>
      </View>

      <FlatList
        data={wishlist}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={[
          styles.list,
          wishlist.length === 0 && styles.listEmpty,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon={<Heart size={52} color={COLORS.border} />}
            title="Wishlist masih kosong"
            subtitle="Tekan ikon ♡ pada produk untuk menyimpannya di sini"
          />
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: COLORS.bgCard,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.separator,
  },
  headerTitle: {
    fontSize: FONTS.xl,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
  },
  headerSub: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  headerBadge: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.pill,
    backgroundColor: '#FFF0F3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // List
  list: {
    padding: 20,
    paddingBottom: 120,
  },
  listEmpty: {
    flexGrow: 1,
  },

  // Card
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    marginBottom: 14,
    ...SHADOW.card,
    overflow: 'hidden',
    padding: 12,
    alignItems: 'center',
    gap: 12,
  },

  // Thumbnail
  thumbWrap: {
    width: 80,
    height: 80,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    backgroundColor: COLORS.primaryBg,
    flexShrink: 0,
  },
  thumb: {
    width: '100%',
    height: '100%',
  },

  // Info
  info: {
    flex: 1,
  },
  category: {
    fontSize: 10,
    fontWeight: FONTS.bold,
    color: COLORS.primaryLight,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 3,
  },
  name: {
    fontSize: FONTS.sm,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
    lineHeight: 18,
    marginBottom: 5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 5,
  },
  ratingText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: FONTS.semibold,
  },
  price: {
    fontSize: FONTS.md,
    fontWeight: FONTS.extrabold,
    color: COLORS.textPrimary,
  },

  // Actions
  actions: {
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    paddingVertical: 4,
  },
  deleteBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.pill,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default WishlistScreen;
