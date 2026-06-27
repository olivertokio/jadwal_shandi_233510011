import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps, ComponentType } from 'react';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import JadwalScreen from './screens/JadwalScreen';
import PertemuanScreen from './screens/PertemuanScreen';
import RingkasanScreen from './screens/RingkasanScreen';

type TabKey = 'ringkasan' | 'pertemuan' | 'jadwal';
type MaterialIconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

type TabConfig = {
  key: TabKey;
  label: string;
  icon: MaterialIconName;
  title: string;
  subtitle: string;
};

const tabs: TabConfig[] = [
  {
    key: 'ringkasan',
    label: 'Ringkasan',
    icon: 'book-education-outline',
    title: 'Halo, Mahasiswa',
    subtitle: 'Sistem Jadwal Kuliah',
  },
  {
    key: 'pertemuan',
    label: 'Pertemuan',
    icon: 'clipboard-text-outline',
    title: 'Daftar Pertemuan',
    subtitle: 'Total seluruh pertemuan semester ini',
  },
  {
    key: 'jadwal',
    label: 'Jadwal',
    icon: 'calendar-month-outline',
    title: 'Jadwal Mingguan',
    subtitle: 'Jadwal kuliah berdasarkan hari',
  },
];

const screens: Record<TabKey, ComponentType> = {
  ringkasan: RingkasanScreen,
  pertemuan: PertemuanScreen,
  jadwal: JadwalScreen,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('ringkasan');
  const ActiveScreen = screens[activeTab];
  const activeTabConfig = tabs.find((tab) => tab.key === activeTab) ?? tabs[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F6FF" />
      <LinearGradient
        colors={['#F8F7FF', '#EEF3FF', '#FFFFFF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{activeTabConfig.title}</Text>
            <Text style={styles.subtitle}>{activeTabConfig.subtitle}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
          </View>
        </View>

        <View style={styles.screenArea}>
          <ActiveScreen />
        </View>

        <View style={styles.bottomNav}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;

            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.tabButton}
                activeOpacity={0.85}
                onPress={() => setActiveTab(tab.key)}
              >
                {isActive ? (
                  <LinearGradient
                    colors={['#7C6FF6', '#A78BFA']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.activeTabSurface}
                  >
                    <MaterialCommunityIcons name={tab.icon} size={17} color="#FFFFFF" />
                    <Text style={styles.activeTabText}>{tab.label}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.inactiveTabSurface}>
                    <MaterialCommunityIcons name={tab.icon} size={17} color="#6B7280" />
                    <Text style={styles.tabText}>{tab.label}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6FF',
  },
  container: {
    flex: 1,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#6B7280',
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#A78BFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  screenArea: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 8,
    margin: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  tabButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  activeTabSurface: {
    minHeight: 44,
    width: '100%',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 7,
  },
  inactiveTabSurface: {
    minHeight: 44,
    width: '100%',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 7,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#6B7280',
  },
  activeTabText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
