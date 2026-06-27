import { StyleSheet, Text, View } from 'react-native';

import type { Course } from '../data/jadwalData';

type CourseCardProps = {
  course: Course;
};

const CourseCard = ({ course }: CourseCardProps) => (
  <View style={styles.card}>
    <View style={styles.headerRow}>
      <View style={styles.titleGroup}>
        <Text style={styles.courseName}>{course.nama}</Text>
        <Text style={styles.courseCode}>{course.kode}</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{course.sks} SKS</Text>
      </View>
    </View>
    <Text style={styles.lecturer}>{course.dosen}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleGroup: {
    flex: 1,
  },
  courseName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 20,
  },
  courseCode: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
    color: '#7C6FF6',
  },
  badge: {
    backgroundColor: '#EEF0FF',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#5146D8',
  },
  lecturer: {
    marginTop: 12,
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
});

export default CourseCard;
