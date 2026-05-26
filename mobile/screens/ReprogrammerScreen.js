import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import API from '../services/api';

export default function ReprogrammerScreen() {
  const [prompt, setPrompt] = useState('');
  const [componentType, setComponentType] = useState('react');
  const [generatedCode, setGeneratedCode] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateComponent = async () => {
    if (!prompt.trim()) {
      Alert.alert('Erro', 'Digite um prompt válido');
      return;
    }

    setLoading(true);
    try {
      const response = await API.post('/api/reprogrammer', {
        prompt,
        componentType
      });

      if (response.data.success) {
        setGeneratedCode(response.data.code);
        Alert.alert('Sucesso', 'Componente gerado!');
      }
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setLoading(false);
    }
  };

  const deployCode = async () => {
    if (!generatedCode) return;
    setLoading(true);
    try {
      const response = await API.post('/api/reprogrammer/deploy', {
        codeId: `comp_${Date.now()}`,
        environment: 'staging'
      });
      Alert.alert('Sucesso', `Deploy: ${response.data.path}`);
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#000000', '#0a1a2e']} style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>🤖 Auto-Reprogramação</Text>

        <Text style={styles.label}>Descreva o Componente</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Um botão com animação..."
          placeholderTextColor="#666"
          value={prompt}
          onChangeText={setPrompt}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Tipo</Text>
        <View style={styles.typeSelector}>
          {['react', 'mobile', 'web'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[styles.typeButton, componentType === type && styles.typeButtonActive]}
              onPress={() => setComponentType(type)}
            >
              <Text style={[styles.typeButtonText, componentType === type && styles.typeButtonTextActive]}>
                {type.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.generateButton} onPress={generateComponent} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.generateButtonText}>🤖 Gerar</Text>
          )}
        </TouchableOpacity>

        {generatedCode && (
          <View style={styles.codeContainer}>
            <Text style={styles.codeTitle}>Código Gerado</Text>
            <View style={styles.codeBox}>
              <Text style={styles.codeText}>{generatedCode.substring(0, 300)}...</Text>
            </View>
            <TouchableOpacity style={styles.deployButton} onPress={deployCode}>
              <Text style={styles.deployButtonText}>🚀 Deploy</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#00D9FF', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#00D9FF', marginBottom: 8 },
  input: {
    backgroundColor: '#0a1a2e',
    borderWidth: 1,
    borderColor: '#00D9FF',
    borderRadius: 8,
    padding: 12,
    color: '#FFF',
    fontSize: 14,
    marginBottom: 15,
    textAlignVertical: 'top'
  },
  typeSelector: { flexDirection: 'row', gap: 10, marginBottom: 15 },
  typeButton: { flex: 1, paddingVertical: 10, borderRadius: 6, borderWidth: 1, borderColor: '#444', alignItems: 'center' },
  typeButtonActive: { backgroundColor: '#00D9FF', borderColor: '#00D9FF' },
  typeButtonText: { color: '#888', fontSize: 12, fontWeight: 'bold' },
  typeButtonTextActive: { color: '#000' },
  generateButton: { backgroundColor: '#00FF88', paddingVertical: 15, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  generateButtonText: { color: '#000', fontSize: 16, fontWeight: 'bold' },
  codeContainer: { marginTop: 20 },
  codeTitle: { fontSize: 14, fontWeight: 'bold', color: '#00D9FF', marginBottom: 10 },
  codeBox: { backgroundColor: '#0a1a2e', borderWidth: 1, borderColor: '#00D9FF', borderRadius: 8, padding: 12, maxHeight: 200 },
  codeText: { color: '#00FF88', fontSize: 10, fontFamily: 'monospace' },
  deployButton: { backgroundColor: '#FF0055', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 15 },
  deployButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});
