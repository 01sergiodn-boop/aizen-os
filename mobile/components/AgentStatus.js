import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AgentStatus({ agent }) {
  const statusColor = agent.status === 'idle' ? '#00FF88' : agent.status === 'executing' ? '#FFD700' : '#FF0055';

  return (
    <View style={[styles.container, { borderLeftColor: statusColor }]}>
      <View style={styles.headerRow}>
        <Text style={styles.agentName}>{agent.name}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{agent.status.toUpperCase()}</Text>
        </View>
      </View>
      <View style={styles.detailsRow}>
        <Text style={styles.detail}>Tipo: {agent.type}</Text>
        <Text style={styles.detail}>Prioridade: {agent.priority}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderLeftWidth: 4, paddingLeft: 12, marginBottom: 10, paddingVertical: 10, borderRadius: 6 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  agentName: { fontSize: 16, fontWeight: 'bold', color: '#00D9FF' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4 },
  statusText: { fontSize: 10, fontWeight: 'bold', color: '#000' },
  detailsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  detail: { fontSize: 12, color: '#888' }
});
