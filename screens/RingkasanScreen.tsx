import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import CourseCard from '../components/CourseCard';
import { mataKuliahData } from '../data/jadwalData';

const totalSks = mataKuliahData.reduce((total, course) => total + course.sks, 0);

const RingkasanScreen = () => (
  <ScrollView
    contentContainerStyle={styles.content}
    showsVerticalScrollIndicator={false}
  >
    <LinearGradient
      colors={['#7C6FF6', '#A78BFA']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.summaryCard}
    >
      <Text style={styles.summaryLabel}>Total Mata Kuliah</Text>
      <Text style={styles.summaryValue}>{mataKuliahData.length} Mata Kuliah</Text>
      <View style={styles.summaryFooter}>
        <Text style={styles.summaryMeta}>Semester Ganjil</Text>
        <Text style={styles.summaryMeta}>{totalSks} SKS</Text>
      </View>
    </LinearGradient>

    <Text style={styles.sectionTitle}>Ringkasan Mata Kuliah</Text>
    {mataKuliahData.map((course) => (
      <CourseCard key={course.id} course={course} />
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  summaryCard: {
    backgroundColor: '#7C6FF6',
    borderRadius: 24,
    padding: 22,
    marginBottom: 24,
    shadowColor: '#5146D8',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 4,
  },
  summaryLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EEF0FF',
  },
  summaryValue: {
    marginTop: 8,
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  summaryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
  },
  summaryMeta: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionTitle: {
    marginBottom: 12,
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
});

export default RingkasanScreen;
