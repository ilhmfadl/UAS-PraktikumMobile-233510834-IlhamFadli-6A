import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useProducts from '../hooks/useProducts';
import useProductFilter from '../hooks/useProductFilter';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import EmptyState from '../components/Empty';
import ErrorState from '../components/Error';
import { useAuth } from '../context/AuthContext';
import { Search, X, Sliders, Package, ShoppingBag } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS, SHADOW } from '../constants/theme';

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { products, isLoading, isRefreshing, error, loadProducts } = useProducts();
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    categories,
    filteredProducts,
  } = useProductFilter(products);

  // Render each product card — 2 per row using numColumns
  const renderProduct = ({ item }) => (
    <ProductCard
      product={item}
      onPress={() => navigation.navigate('Detail', { product: item })}
    />
  );

  const keyExtractor = (item) => String(item.id);

  if (isLoading) return <Loading message="Memuat produk..." />;

  if (error && products.length === 0) {
    return <ErrorState onRetry={() => loadProducts()} />;
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />

      {/* Sticky header area */}
      <View style={styles.stickyHeader}>
        {/* Greeting */}
        <View style={styles.greetingRow}>
          <View>
            <Text style={styles.greeting}>
              Hai, {user?.firstName || 'Emily'} 👋
            </Text>
            <Text style={styles.greetingSub}>
              Temukan produk terbaik untukmu
            </Text>
          </View>
          <View style={styles.avatarSmall}>
            <ShoppingBag size={20} color={COLORS.primary} />
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Search size={17} color={COLORS.textMuted} style={{ marginRight: 10 }} />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Cari produk, brand, kategori..."
            placeholderTextColor={COLORS.textMuted}
            clearButtonMode="while-editing"
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} activeOpacity={0.7}>
              <X size={16} color={COLORS.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Category Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, selectedCategory === cat && styles.chipActive]}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.75}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedCategory === cat && styles.chipTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Results count */}
      <View style={styles.resultsRow}>
        <Text style={styles.resultsText}>
          {filteredProducts.length} produk
          {searchQuery ? ` untuk "${searchQuery}"` : ''}
        </Text>
        <Sliders size={16} color={COLORS.textMuted} />
      </View>

      {/* Product Grid — 2 columns */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={keyExtractor}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={[
          styles.listContent,
          filteredProducts.length === 0 && styles.listEmpty,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon={<Package size={44} color={COLORS.primaryLight} />}
            title={searchQuery ? 'Produk tidak ditemukan' : 'Belum ada produk'}
            subtitle={
              searchQuery
                ? `Tidak ada hasil untuk "${searchQuery}"`
                : 'Coba lagi nanti'
            }
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => loadProducts(true)}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
        initialNumToRender={8}
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  // Sticky header
  stickyHeader: {
    backgroundColor: COLORS.bgCard,
    paddingTop: 8,
    paddingBottom: 0,
    ...SHADOW.soft,
    zIndex: 10,
  },

  // Greeting
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 4,
  },
  greeting: {
    fontSize: FONTS.lg,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
  },
  greetingSub: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  avatarSmall: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Search
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.pill,
    marginHorizontal: 20,
    paddingHorizontal: 18,
    height: 48,
    marginBottom: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    fontSize: FONTS.sm,
    color: COLORS.textPrimary,
    paddingVertical: 0,
    fontWeight: FONTS.medium,
  },

  // Category chips
  chipRow: {
    paddingHorizontal: 20,
    gap: 8,
    flexDirection: 'row',
    paddingBottom: 16,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.bg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    fontWeight: FONTS.semibold,
    textTransform: 'capitalize',
  },
  chipTextActive: {
    color: COLORS.textWhite,
  },

  // Results bar
  resultsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  resultsText: {
    fontSize: FONTS.xs,
    color: COLORS.textSecondary,
    fontWeight: FONTS.semibold,
  },

  // FlatList
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 100, // ruang untuk floating tab bar
    paddingTop: 4,
  },
  listEmpty: {
    flexGrow: 1,
  },
});

export default HomeScreen;
