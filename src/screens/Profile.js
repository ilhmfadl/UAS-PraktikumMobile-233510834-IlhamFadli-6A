import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  Switch,
  StatusBar,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import ButtonPrimary from '../components/Button';
import {
  Heart,
  ShoppingBag,
  MapPin,
  Bell,
  Lock,
  HelpCircle,
  ChevronRight,
  LogOut,
  X,
  Check,
  Package,
  MessageCircle,
  Phone,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, RADIUS, SHADOW } from '../constants/theme';

const ProfileScreen = () => {
  const { user, logout, wishlist } = useAuth();
  const navigation = useNavigation();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [notifEnabled, setNotifEnabled] = useState(true);

  // Modal states
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showFaqModal, setShowFaqModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [address, setAddress] = useState('');
  const [savedAddress, setSavedAddress] = useState('');
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  // ── Handlers ──────────────────────────────────────────────
  const handleLogout = () => {
    Alert.alert('Konfirmasi', 'Yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: async () => {
          setIsLoggingOut(true);
          try {
            // Cukup panggil logout() — RootNav otomatis switch ke AuthNavigator
            await logout();
          } catch (e) {
            console.warn('Logout error', e);
          } finally {
            setIsLoggingOut(false);
          }
        },
      },
    ]);
  };

  const handleSaveAddress = () => {
    if (!address.trim()) {
      Alert.alert('Peringatan', 'Alamat tidak boleh kosong.');
      return;
    }
    setSavedAddress(address.trim());
    setShowAddressModal(false);
    Alert.alert('Berhasil', 'Alamat pengiriman telah disimpan! ✅');
  };

  const handleChangePassword = () => {
    if (!oldPass || !newPass || !confirmPass) {
      Alert.alert('Peringatan', 'Semua kolom harus diisi.');
      return;
    }
    if (newPass.length < 6) {
      Alert.alert('Peringatan', 'Password baru minimal 6 karakter.');
      return;
    }
    if (newPass !== confirmPass) {
      Alert.alert('Peringatan', 'Konfirmasi password tidak cocok.');
      return;
    }
    setOldPass(''); setNewPass(''); setConfirmPass('');
    setShowPasswordModal(false);
    Alert.alert('Berhasil', 'Password berhasil diubah! 🔒');
  };

  // ── Data ──────────────────────────────────────────────────
  const initials = 'EJ';
  const fullName = 'Emily Johnson';
  const EMAIL = 'emily.johnson@x.dummyjson.com';

  const faqItems = [
    { q: 'Bagaimana cara menambah wishlist?', a: 'Tekan ikon ♡ pada kartu produk atau halaman detail produk.' },
    { q: 'Dari mana data produk berasal?', a: 'Data produk berasal dari API DummyJSON (dummyjson.com/products).' },
    { q: 'Bagaimana cara logout?', a: 'Buka halaman Profil → scroll ke bawah → tekan tombol "Keluar dari Akun".' },
    { q: 'Apakah wishlist tersimpan permanen?', a: 'Ya, wishlist disimpan di AsyncStorage sehingga tetap ada meski aplikasi ditutup.' },
    { q: 'Bagaimana cara mencari produk?', a: 'Gunakan kotak pencarian di halaman Beranda, ketik nama produk/brand/kategori.' },
  ];

  const menuGroups = [
    {
      title: 'Aktivitas',
      items: [
        {
          icon: Heart,
          label: 'Wishlist Saya',
          value: `${wishlist.length} item`,
          color: COLORS.wishlist,
          onPress: () => navigation.navigate('Wishlist'),
        },
        {
          icon: ShoppingBag,
          label: 'Pesanan Saya',
          value: '0 pesanan',
          color: COLORS.primary,
          onPress: () => setShowOrderModal(true),
        },
        {
          icon: MapPin,
          label: 'Alamat Pengiriman',
          value: savedAddress ? 'Tersimpan' : 'Tambah',
          color: COLORS.success,
          onPress: () => setShowAddressModal(true),
        },
      ],
    },
    {
      title: 'Pengaturan',
      items: [
        {
          icon: Bell,
          label: 'Notifikasi',
          value: null, // dirender sebagai Switch
          color: COLORS.warning,
          isToggle: true,
          onPress: () => setNotifEnabled((v) => !v),
        },
        {
          icon: Lock,
          label: 'Ubah Password',
          value: '',
          color: COLORS.accent,
          onPress: () => setShowPasswordModal(true),
        },
        {
          icon: HelpCircle,
          label: 'Bantuan & FAQ',
          value: '',
          color: COLORS.textSecondary,
          onPress: () => setShowFaqModal(true),
        },
      ],
    },
  ];

  // ── Render ─────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil</Text>
        </View>

        {/* ── Hero card ── */}
        <View style={styles.heroCard}>
          <View style={styles.heroBg} />

          {/* Avatar */}
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={styles.avatarBadge}>
              <Check size={12} color={COLORS.textWhite} strokeWidth={3} />
            </View>
          </View>

          <Text style={styles.name}>{fullName}</Text>
          <Text style={styles.email}>{EMAIL}</Text>
          <Text style={styles.username}>@{user?.username || 'emilys'}</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <StatItem value={wishlist.length} label="Wishlist" />
            <View style={styles.statDivider} />
            <StatItem value="0" label="Pesanan" />
            <View style={styles.statDivider} />
            <StatItem value="0" label="Ulasan" />
          </View>
        </View>

        {/* ── Menu groups ── */}
        {menuGroups.map((group) => (
          <View key={group.title} style={styles.menuSection}>
            <Text style={styles.menuGroupTitle}>{group.title}</Text>
            <View style={styles.menuCard}>
              {group.items.map((item, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.menuItem,
                    idx < group.items.length - 1 && styles.menuItemBorder,
                  ]}
                  onPress={item.onPress}
                  activeOpacity={0.7}
                >
                  <View style={[styles.menuIconWrap, { backgroundColor: item.color + '18' }]}>
                    <item.icon size={18} color={item.color} />
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <View style={styles.menuRight}>
                    {item.isToggle ? (
                      <Switch
                        value={notifEnabled}
                        onValueChange={() => setNotifEnabled((v) => !v)}
                        trackColor={{ false: COLORS.border, true: COLORS.primary + '99' }}
                        thumbColor={notifEnabled ? COLORS.primary : '#fff'}
                        ios_backgroundColor={COLORS.border}
                      />
                    ) : (
                      <>
                        {item.value ? (
                          <Text style={styles.menuValue}>{item.value}</Text>
                        ) : null}
                        <ChevronRight size={16} color={COLORS.textMuted} />
                      </>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* ── App info ── */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>KampusMarket v1.0.0</Text>
          <Text style={styles.appTagline}>Marketplace Mahasiswa Indonesia 🎓</Text>
        </View>

        {/* ── Logout ── */}
        <View style={styles.logoutWrap}>
          <ButtonPrimary
            title={isLoggingOut ? 'Keluar...' : 'Keluar dari Akun'}
            onPress={handleLogout}
            loading={isLoggingOut}
            variant="ghost"
            leftIcon={<LogOut size={18} color={COLORS.danger} />}
          />
        </View>
      </ScrollView>

      {/* ════════════════ MODAL: Alamat ════════════════ */}
      <Modal visible={showAddressModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Alamat Pengiriman</Text>
              <TouchableOpacity onPress={() => setShowAddressModal(false)}>
                <X size={22} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
            {savedAddress ? (
              <View style={styles.savedAddressBox}>
                <MapPin size={16} color={COLORS.success} />
                <Text style={styles.savedAddressText}>{savedAddress}</Text>
              </View>
            ) : null}
            <Text style={styles.modalLabel}>
              {savedAddress ? 'Perbarui Alamat' : 'Tambah Alamat Baru'}
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Jl. Contoh No. 123, Kota, Provinsi"
              placeholderTextColor={COLORS.textMuted}
              value={address}
              onChangeText={setAddress}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
            <ButtonPrimary
              title="Simpan Alamat"
              onPress={handleSaveAddress}
              style={styles.modalBtn}
              leftIcon={<Check size={16} color={COLORS.textWhite} />}
            />
          </View>
        </View>
      </Modal>

      {/* ════════════════ MODAL: Password ════════════════ */}
      <Modal visible={showPasswordModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Ubah Password</Text>
              <TouchableOpacity onPress={() => { setShowPasswordModal(false); setOldPass(''); setNewPass(''); setConfirmPass(''); }}>
                <X size={22} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalLabel}>Password Lama</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Masukkan password lama"
              placeholderTextColor={COLORS.textMuted}
              value={oldPass}
              onChangeText={setOldPass}
              secureTextEntry
            />
            <Text style={styles.modalLabel}>Password Baru</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Min. 6 karakter"
              placeholderTextColor={COLORS.textMuted}
              value={newPass}
              onChangeText={setNewPass}
              secureTextEntry
            />
            <Text style={styles.modalLabel}>Konfirmasi Password</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Ulangi password baru"
              placeholderTextColor={COLORS.textMuted}
              value={confirmPass}
              onChangeText={setConfirmPass}
              secureTextEntry
            />
            <ButtonPrimary
              title="Simpan Password"
              onPress={handleChangePassword}
              style={styles.modalBtn}
              leftIcon={<Lock size={16} color={COLORS.textWhite} />}
            />
          </View>
        </View>
      </Modal>

      {/* ════════════════ MODAL: FAQ ════════════════ */}
      <Modal visible={showFaqModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, styles.modalSheetTall]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Bantuan & FAQ</Text>
              <TouchableOpacity onPress={() => setShowFaqModal(false)}>
                <X size={22} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              {faqItems.map((item, i) => (
                <View key={i} style={styles.faqItem}>
                  <View style={styles.faqQ}>
                    <MessageCircle size={14} color={COLORS.primary} style={{ marginRight: 8, marginTop: 2 }} />
                    <Text style={styles.faqQuestion}>{item.q}</Text>
                  </View>
                  <Text style={styles.faqAnswer}>{item.a}</Text>
                </View>
              ))}
              {/* Contact */}
              <View style={styles.contactBox}>
                <Phone size={16} color={COLORS.primary} />
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.contactTitle}>Hubungi Kami</Text>
                  <Text style={styles.contactSub}>emily.johnson@x.dummyjson.com</Text>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ════════════════ MODAL: Pesanan ════════════════ */}
      <Modal visible={showOrderModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Pesanan Saya</Text>
              <TouchableOpacity onPress={() => setShowOrderModal(false)}>
                <X size={22} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
            <View style={styles.emptyOrder}>
              <Package size={52} color={COLORS.border} />
              <Text style={styles.emptyOrderTitle}>Belum ada pesanan</Text>
              <Text style={styles.emptyOrderSub}>
                Pesanan kamu akan muncul di sini setelah berhasil dibuat.
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const StatItem = ({ value, label }) => (
  <View style={styles.stat}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingBottom: 120 },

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
  headerTitle: { fontSize: FONTS.xl, fontWeight: FONTS.black, color: COLORS.textPrimary },

  // Hero card
  heroCard: {
    margin: 20,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    alignItems: 'center',
    paddingBottom: 24,
    ...SHADOW.card,
  },
  heroBg: { width: '100%', height: 90, backgroundColor: COLORS.primaryDark },
  avatarWrap: { marginTop: -40, position: 'relative', marginBottom: 14 },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: COLORS.bgCard,
    ...SHADOW.soft,
  },
  avatarText: { fontSize: FONTS.xxl, fontWeight: FONTS.black, color: COLORS.textWhite },
  avatarBadge: {
    position: 'absolute',
    bottom: 2, right: 2,
    width: 24, height: 24,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.success,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: COLORS.bgCard,
  },
  name: { fontSize: FONTS.lg, fontWeight: FONTS.black, color: COLORS.textPrimary, marginBottom: 3 },
  email: { fontSize: FONTS.xs, color: COLORS.textSecondary, marginBottom: 2 },
  username: { fontSize: FONTS.xs, color: COLORS.primaryLight, fontWeight: FONTS.semibold, marginBottom: 20 },

  // Stats
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '88%',
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    paddingVertical: 14,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: FONTS.lg, fontWeight: FONTS.black, color: COLORS.textPrimary },
  statLabel: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: 2 },
  statDivider: { width: 1, height: 28, backgroundColor: COLORS.border },

  // Menu
  menuSection: { paddingHorizontal: 20, marginBottom: 20 },
  menuGroupTitle: {
    fontSize: FONTS.xs, fontWeight: FONTS.bold, color: COLORS.textMuted,
    textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10, marginLeft: 4,
  },
  menuCard: { backgroundColor: COLORS.bgCard, borderRadius: RADIUS.lg, overflow: 'hidden', ...SHADOW.card },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 15, gap: 14 },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.separator },
  menuIconWrap: { width: 38, height: 38, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  menuLabel: { flex: 1, fontSize: FONTS.sm, fontWeight: FONTS.semibold, color: COLORS.textPrimary },
  menuRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  menuValue: { fontSize: FONTS.xs, color: COLORS.textMuted, fontWeight: FONTS.semibold },

  // App info
  appInfo: { alignItems: 'center', paddingVertical: 8, marginBottom: 8 },
  appName: { fontSize: FONTS.xs, color: COLORS.textMuted, fontWeight: FONTS.semibold },
  appTagline: { fontSize: FONTS.xs, color: COLORS.border, marginTop: 2 },

  // Logout
  logoutWrap: { paddingHorizontal: 20, paddingBottom: 20 },

  // ── Modals ──
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15,10,30,0.55)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.bgCard,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 40,
  },
  modalSheetTall: {
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: { fontSize: FONTS.lg, fontWeight: FONTS.black, color: COLORS.textPrimary },
  modalLabel: { fontSize: FONTS.xs, fontWeight: FONTS.bold, color: COLORS.textSecondary, marginBottom: 8, marginTop: 4 },
  modalInput: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: FONTS.sm,
    color: COLORS.textPrimary,
    marginBottom: 14,
    backgroundColor: COLORS.bg,
  },
  modalBtn: { marginTop: 4, width: '100%' },

  // Saved address chip
  savedAddressBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#D1FAE5',
    borderRadius: RADIUS.md,
    padding: 12,
    marginBottom: 16,
  },
  savedAddressText: { flex: 1, fontSize: FONTS.sm, color: COLORS.success, fontWeight: FONTS.semibold },

  // FAQ
  faqItem: {
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.separator,
    paddingBottom: 16,
  },
  faqQ: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  faqQuestion: { flex: 1, fontSize: FONTS.sm, fontWeight: FONTS.bold, color: COLORS.textPrimary },
  faqAnswer: { fontSize: FONTS.xs, color: COLORS.textSecondary, lineHeight: 19, marginLeft: 22 },

  // Contact box
  contactBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBg,
    borderRadius: RADIUS.lg,
    padding: 16,
    marginTop: 8,
    marginBottom: 16,
  },
  contactTitle: { fontSize: FONTS.sm, fontWeight: FONTS.bold, color: COLORS.textPrimary },
  contactSub: { fontSize: FONTS.xs, color: COLORS.textSecondary, marginTop: 2 },

  // Empty order
  emptyOrder: { alignItems: 'center', paddingVertical: 30, gap: 12 },
  emptyOrderTitle: { fontSize: FONTS.md, fontWeight: FONTS.bold, color: COLORS.textPrimary },
  emptyOrderSub: { fontSize: FONTS.sm, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 20 },
});

export default ProfileScreen;
