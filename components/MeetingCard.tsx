import { StyleSheet, Text, View } from 'react-native';

import type { Meeting } from '../data/jadwalData';

type MeetingCardProps = {
  meeting: Meeting;
};

const MeetingCard = ({ meeting }: MeetingCardProps) => (
  <View style={styles.card}>
    <View style={styles.topRow}>
      <Text style={styles.courseName}>{meeting.mataKuliah}</Text>
      <Text style={styles.date}>{meeting.tanggal}</Text>
    </View>
    <Text style={styles.meetingNumber}>Pertemuan {meeting.pertemuan}</Text>
    <Text style={styles.topic}>{meeting.topik}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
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
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  courseName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 20,
  },
  date: {
    fontSize: 12,
    fontWeight: '700',
    color: '#7C6FF6',
  },
  meetingNumber: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
  },
  topic: {
    marginTop: 5,
    fontSize: 13,
    color: '#111827',
    lineHeight: 18,
  },
});

export default MeetingCard;
