import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/Home';
import DetailScreen from '../screens/Detail';
import WishlistScreen from '../screens/Wishlist';
import ProfileScreen from '../screens/Profile';
import { useAuth } from '../context/AuthContext';
import { Home, Heart, User } from 'lucide-react-native';
import { COLORS, FONTS, SHADOW } from '../constants/theme';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

// Home stack: Home → Detail
const HomeStackNavigator = () => (
  <HomeStack.Navigator screenOptions={{ headerShown: false }}>
    <HomeStack.Screen name="Home" component={HomeScreen} />
    <HomeStack.Screen name="Detail" component={DetailScreen} />
  </HomeStack.Navigator>
);

// Custom tab bar icon pill
const TabIcon = ({ IconComponent, label, focused }) => (
  <View style={[styles.tabIconContainer, focused && styles.tabIconFocused]}>
    <IconComponent
      size={22}
      color={focused ? COLORS.textWhite : COLORS.textMuted}
      strokeWidth={focused ? 2.5 : 2}
    />
    {focused && <Text style={styles.tabLabel}>{label}</Text>}
  </View>
);

const MainTabNavigator = () => {
  const { wishlist } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={Home} label="Beranda" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Wishlist"
        component={WishlistScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View>
              <TabIcon IconComponent={Heart} label="Wishlist" focused={focused} />
              {/* Badge for wishlist count */}
              {wishlist.length > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {wishlist.length > 99 ? '99+' : wishlist.length}
                  </Text>
                </View>
              )}
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={User} label="Profil" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 64,
    backgroundColor: COLORS.bgCard,
    borderTopWidth: 0,
    borderRadius: 24,
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    ...SHADOW.strong,
    paddingBottom: 0,
    paddingTop: 0,
  },
  tabBarItem: {
    height: 64,
    paddingVertical: 0,
    marginVertical: 0,
  },
  tabIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100,
    minWidth: 48,
    gap: 6,
  },
  tabIconFocused: {
    backgroundColor: COLORS.primary,
  },
  tabLabel: {
    fontSize: FONTS.sm,
    color: COLORS.textWhite,
    fontWeight: FONTS.bold,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -6,
    backgroundColor: COLORS.wishlist,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: COLORS.bgCard,
  },
  badgeText: {
    fontSize: 9,
    color: COLORS.textWhite,
    fontWeight: FONTS.black,
  },
});

export default MainTabNavigator;
