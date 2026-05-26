import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MetricCard from '../components/MetricCard';
import AgentStatus from '../components/AgentStatus';
import API from '../services/api';

export default function DashboardScreen() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await API.get('/api/metrics');
      setMetrics(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Erro ao buscar métricas:', error);
    }
  };

  if (loading) {
    return (
      <LinearGradient
        colors={['#000000', '#0a1a2e']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#00D9FF" />
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#000000', '#0a1a2e']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>AIZEN-OS</Text>
          <Text style={styles.headerSubtitle}>Sistema Operacional de Inteligência</Text>
        </View>

        <View style={styles.metricsGrid}>
          <MetricCard label="FCR" value={metrics?.fcr?.toFixed(2)} unit="%" color="#00D9FF" />
          <MetricCard label="TMA" value={metrics?.tma?.toFixed(0)} unit="s" color="#00FF88" />
          <MetricCard label="Rechamadas" value={metrics?.rechamadas} unit="" color="#FF0055" />
          <MetricCard label="Satisfação" value={metrics?.satisfacao?.toFixed(2)} unit="/5" color="#FFD700" />
        </View>

        <View style={styles.agentsContainer}>
          <Text style={styles.sectionTitle}>Estado dos Agentes</Text>
          {metrics?.agents?.map((agent) => (
            <AgentStatus key={agent.name} agent={agent} />
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000'
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  scrollView: {
    flex: 1,
    padding: 20
  },
  headerContainer: {
    marginBottom: 30,
    borderBottomWidth: 2,
    borderBottomColor: '#00D9FF',
    paddingBottom: 15
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00D9FF',
    letterSpacing: 2
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
    letterSpacing: 1
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 30,
    gap: 10
  },
  agentsContainer: {
    marginBottom: 30
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00D9FF',
    marginBottom: 15,
    letterSpacing: 1
  }
});
