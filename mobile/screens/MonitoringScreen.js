import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import API from '../services/api';

export default function MonitoringScreen() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const startMonitoring = async () => {
      try {
        await API.post('/api/monitoring/start');
        fetchMetrics();
        const interval = setInterval(fetchMetrics, 3000);
        return () => clearInterval(interval);
      } catch (error) {
        console.error('Erro ao iniciar monitoramento:', error);
      }
    };
    startMonitoring();
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await API.get('/api/metrics');
      setMetrics(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Erro:', error);
    }
  };

  if (loading) {
    return (
      <LinearGradient colors={['#000000', '#0a1a2e']} style={styles.container}>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#00D9FF" />
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#000000', '#0a1a2e']} style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>🔍 Monitoramento em Tempo Real</Text>
        
        <View style={styles.card}>
          <Text style={styles.label}>FCR (First Contact Resolution)</Text>
          <Text style={styles.value}>{metrics?.fcr?.toFixed(2)}%</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${metrics?.fcr}%`, backgroundColor: '#00D9FF' }]} />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>TMA (Avg Handling Time)</Text>
          <Text style={styles.value}>{metrics?.tma?.toFixed(0)}s</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${Math.min(metrics?.tma / 6, 100)}%`, backgroundColor: '#00FF88' }]} />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Satisfação do Cliente</Text>
          <Text style={styles.value}>{metrics?.satisfacao?.toFixed(2)}/5</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(metrics?.satisfacao / 5) * 100}%`, backgroundColor: '#FFD700' }]} />
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollView: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#00D9FF', marginBottom: 20, letterSpacing: 1 },
  card: { backgroundColor: 'rgba(0, 217, 255, 0.1)', borderWidth: 1, borderColor: '#00D9FF', borderRadius: 12, padding: 15, marginBottom: 15 },
  label: { fontSize: 14, color: '#00D9FF', marginBottom: 5 },
  value: { fontSize: 32, fontWeight: 'bold', color: '#00D9FF', marginBottom: 10 },
  progressBar: { height: 8, backgroundColor: '#0a1a2e', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4 }
});
