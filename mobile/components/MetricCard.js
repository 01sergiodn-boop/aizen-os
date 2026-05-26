import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MetricCard({ label, value, unit, color }) {
  return (
    <View style={[styles.container, { borderColor: color }]}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueContainer}>
        <Text style={[styles.value, { color }]}>{value || '—'}</Text>
        <Text style={[styles.unit, { color }]}>{unit}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: '48%',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: 'rgba(0, 217, 255, 0.05)'
  },
  label: { fontSize: 12, color: '#888', letterSpacing: 1, marginBottom: 8 },
  valueContainer: { flexDirection: 'row', alignItems: 'baseline' },
  value: { fontSize: 24, fontWeight: 'bold' },
  unit: { fontSize: 12, marginLeft: 4, opacity: 0.7 }
});
