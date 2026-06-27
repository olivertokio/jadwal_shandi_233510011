import { StyleSheet, Text, View } from 'react-native';

import type { Schedule } from '../data/jadwalData';

type ScheduleCardProps = {
  schedule: Schedule;
};

const ScheduleCard = ({ schedule }: ScheduleCardProps) => (
  <View style={styles.card}>
    <View style={styles.timeBox}>
      <Text style={styles.time}>{schedule.jam}</Text>
    </View>
    <View style={styles.detail}>
      <Text style={styles.courseName}>{schedule.mataKuliah}</Text>
      <Text style={styles.room}>{schedule.ruangan}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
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
  timeBox: {
    width: 92,
    minHeight: 54,
    borderRadius: 14,
    backgroundColor: '#EEF0FF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  time: {
    fontSize: 11,
    fontWeight: '800',
    color: '#5146D8',
    textAlign: 'center',
    lineHeight: 16,
  },
  detail: {
    flex: 1,
  },
  courseName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 20,
  },
  room: {
    marginTop: 5,
    fontSize: 13,
    color: '#6B7280',
  },
});

export default ScheduleCard;
