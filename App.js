import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';

export default function App() {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarCep() {
    if (cep.length !== 8) {
      Alert.alert('CEP inválido', 'Digite exatamente 8 números.');
      return;
    }

    setEndereco(null);
    setLoading(true);

    try {
      const resposta = await fetch(
        `https://viacep.com.br/ws/${cep}/json/`
      );

      const dados = await resposta.json();

      if (dados.erro) {
        Alert.alert('Erro', 'CEP não encontrado.');
        return;
      }

      setEndereco(dados);
    } catch (erro) {
      Alert.alert(
        'Erro',
        'Não foi possível conectar.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        📍 Busca CEP
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o CEP"
        value={cep}
        onChangeText={setCep}
        keyboardType="numeric"
        maxLength={8}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={buscarCep}
      >
        <Text style={styles.botaoTexto}>
          Buscar
        </Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#1565C0"
          style={{ marginTop: 20 }}
        />
      )}

      {endereco && (
        <View style={styles.resultado}>
          <Text style={styles.item}>
            <Text style={styles.label}>
              CEP:
            </Text>{' '}
            {endereco.cep}
          </Text>

          <Text style={styles.item}>
            <Text style={styles.label}>
              Rua:
            </Text>{' '}
            {endereco.logradouro}
          </Text>

          <Text style={styles.item}>
            <Text style={styles.label}>
              Bairro:
            </Text>{' '}
            {endereco.bairro}
          </Text>

          <Text style={styles.item}>
            <Text style={styles.label}>
              Cidade:
            </Text>{' '}
            {endereco.localidade}
          </Text>

          <Text style={styles.item}>
            <Text style={styles.label}>
              Estado:
            </Text>{' '}
            {endereco.uf}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
    padding: 24,
    paddingTop: 80,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#1565C0',
  },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    marginBottom: 12,
  },

  botao: {
    backgroundColor: '#1565C0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resultado: {
    marginTop: 30,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#1565C0',
  },

  item: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },

  label: {
    fontWeight: 'bold',
  },
});