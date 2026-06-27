import { SectionList, StyleSheet, Text, View } from 'react-native';

import ScheduleCard from '../components/ScheduleCard';
import { jadwalMingguanData } from '../data/jadwalData';
import type { Schedule, ScheduleSection } from '../data/jadwalData';

const JadwalScreen = () => (
  <SectionList<Schedule, ScheduleSection>
    sections={jadwalMingguanData}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => <ScheduleCard schedule={item} />}
    renderSectionHeader={({ section }) => (
      <Text style={styles.sectionHeader}>{section.title}</Text>
    )}
    ItemSeparatorComponent={() => <View style={styles.separator} />}
    contentContainerStyle={styles.content}
    stickySectionHeadersEnabled={false}
    showsVerticalScrollIndicator={false}
  />
);

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    marginTop: 18,
    marginBottom: 10,
  },
  separator: {
    height: 12,
  },
});

export default JadwalScreen;
