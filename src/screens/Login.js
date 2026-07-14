import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword } from '../utils/validation';
import InputField from '../components/Input';
import ButtonPrimary from '../components/Button';
import { ShoppingBag, Mail, Lock, ArrowRight } from 'lucide-react-native';
import { COLORS, FONTS, RADIUS, SHADOW } from '../constants/theme';

const { height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
  const { login } = useAuth();

  const [email, setEmail] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setIsLoading(true);
    try {
      await login(email.trim(), password);
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Login gagal. Periksa kredensial Anda.';
      Alert.alert('Login Gagal', message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Top hero section */}
          <View style={styles.hero}>
            {/* Logo circle */}
            <View style={styles.logoWrap}>
              <View style={styles.logoCircle}>
                <ShoppingBag size={32} color={COLORS.textWhite} />
              </View>
            </View>

            <Text style={styles.heroTitle}>KampusMarket</Text>
            <Text style={styles.heroSub}>
              Marketplace eksklusif untuk mahasiswa Indonesia 🎓
            </Text>
          </View>

          {/* White form card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Masuk ke Akun</Text>
            <Text style={styles.cardSub}>Selamat datang kembali 👋</Text>

            <InputField
              label="Username / Email"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors((e) => ({ ...e, email: null }));
              }}
              placeholder="Masukkan username atau email"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
              leftIcon={<Mail size={18} color={COLORS.textMuted} />}
            />

            <InputField
              label="Password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors((e) => ({ ...e, password: null }));
              }}
              placeholder="Masukkan password"
              secureTextEntry
              error={errors.password}
              leftIcon={<Lock size={18} color={COLORS.textMuted} />}
            />

            {/* Hint box */}
            <View style={styles.hintBox}>
              <Text style={styles.hintText}>
                💡 Demo: <Text style={styles.hintBold}>emilys</Text> / <Text style={styles.hintBold}>emilyspass</Text>
              </Text>
            </View>

            <ButtonPrimary
              title="Masuk Sekarang"
              onPress={handleLogin}
              loading={isLoading}
              style={styles.loginBtn}
              leftIcon={<ArrowRight size={18} color={COLORS.textWhite} />}
            />

            {/* Register link */}
            <View style={styles.registerRow}>
              <Text style={styles.registerText}>Belum punya akun? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.registerLink}>Daftar Gratis</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom spacer */}
          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
  },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
  },

  // Hero
  hero: {
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 48,
    alignItems: 'center',
    backgroundColor: COLORS.primaryDark,
  },
  logoWrap: {
    marginBottom: 20,
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.strong,
  },
  heroTitle: {
    fontSize: FONTS.xxxl,
    fontWeight: FONTS.black,
    color: COLORS.textWhite,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  heroSub: {
    fontSize: FONTS.sm,
    color: COLORS.primaryLight,
    textAlign: 'center',
    lineHeight: 20,
  },

  // Card
  card: {
    backgroundColor: COLORS.bgCard,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 28,
    paddingTop: 36,
    paddingBottom: 24,
    flex: 1,
    minHeight: height * 0.58,
  },
  cardTitle: {
    fontSize: FONTS.xl,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  cardSub: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    marginBottom: 28,
  },

  // Hint box
  hintBox: {
    backgroundColor: COLORS.primaryBg,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 24,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  hintText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  hintBold: {
    fontWeight: FONTS.bold,
    color: COLORS.primary,
  },

  loginBtn: {
    width: '100%',
  },

  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  registerText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
  },
  registerLink: {
    fontSize: FONTS.sm,
    color: COLORS.primary,
    fontWeight: FONTS.bold,
  },
});

export default LoginScreen;
