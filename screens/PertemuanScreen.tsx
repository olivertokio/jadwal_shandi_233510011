import type { ListRenderItem } from 'react-native';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import MeetingCard from '../components/MeetingCard';
import { pertemuanData } from '../data/jadwalData';
import type { Meeting } from '../data/jadwalData';

const renderItem: ListRenderItem<Meeting> = ({ item }) => <MeetingCard meeting={item} />;

const PertemuanScreen = () => (
  <FlatList
    data={pertemuanData}
    renderItem={renderItem}
    keyExtractor={(item) => item.id}
    ItemSeparatorComponent={() => <View style={styles.separator} />}
    ListHeaderComponent={
      <View style={styles.listHeader}>
        <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
        <Text style={styles.headerSubtitle}>
          Total {pertemuanData.length} pertemuan semester ini
        </Text>
      </View>
    }
    ListEmptyComponent={
      <View style={styles.emptyCard}>
        <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
      </View>
    }
    contentContainerStyle={styles.content}
    showsVerticalScrollIndicator={false}
  />
);

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  listHeader: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    marginTop: 6,
    fontSize: 13,
    color: '#6B7280',
  },
  separator: {
    height: 12,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyText: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default PertemuanScreen;
