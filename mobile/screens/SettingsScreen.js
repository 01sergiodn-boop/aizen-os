import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Você será desconectado?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Logout',
        onPress: async () => {
          await AsyncStorage.removeItem('authToken');
          Alert.alert('Sucesso', 'Você foi desconectado');
        }
      }
    ]);
  };

  return (
    <LinearGradient colors={['#000000', '#0a1a2e']} style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>⚙️ Configurações</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Aparência</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Modo Escuro</Text>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#767577', true: '#00D9FF' }}
              thumbColor={darkMode ? '#00D9FF' : '#f4f3f4'}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sincronização</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Sincronização Automática</Text>
            <Switch value={autoSync} onValueChange={setAutoSync} />
          </View>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Notificações</Text>
            <Switch value={notifications} onValueChange={setNotifications} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre</Text>
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>AIZEN-OS v1.0.0</Text>
            <Text style={styles.infoText}>Artificial General Intelligence Operating System</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Fazer Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#00D9FF', marginBottom: 20 },
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#00D9FF', marginBottom: 12 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1a3a4a' },
  settingLabel: { fontSize: 14, color: '#FFF' },
  infoBox: { backgroundColor: 'rgba(0, 217, 255, 0.1)', borderWidth: 1, borderColor: '#00D9FF', borderRadius: 8, padding: 15 },
  infoText: { color: '#00D9FF', fontSize: 12, marginBottom: 5 },
  logoutButton: { backgroundColor: '#FF0055', paddingVertical: 15, borderRadius: 8, alignItems: 'center', marginTop: 30 },
  logoutButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});
