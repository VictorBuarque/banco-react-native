import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { Text, View } from "@/components/Themed";
import Slider from "@react-native-community/slider";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";

export default function TabOneScreen() {
  const [limite, setLimite] = useState(0);
  const [nomeTitular, setNomeTitular] = useState("");
  const [idadeTitular, setIdadeTitular] = useState("");
  const [sexo, setSexo] = useState("");
  const [estudante, setEstudante] = useState(false);
  const [dadosConta, setDadosConta] = useState<string>("");

  const handleAbrirConta = () => {
    // Validação: verificar se todos os campos estão preenchidos
    if (!nomeTitular.trim()) {
      Alert.alert("Erro", "Por favor, preencha o nome do titular.");
      return;
    }
    if (!idadeTitular.trim() || parseInt(idadeTitular) <= 0) {
      Alert.alert("Erro", "Por favor, preencha uma idade válida.");
      return;
    }
    if (!sexo) {
      Alert.alert("Erro", "Por favor, selecione o sexo.");
      return;
    }

    // Preparar dados para exibição
    const dados = `Nome: ${nomeTitular}\nIdade: ${idadeTitular} anos\nSexo: ${sexo}\nLimite: R$ ${limite.toFixed(
      2
    )}\nEstudante: ${estudante ? "Sim" : "Não"}`;

    // Atualizar estado para mostrar na tela
    setDadosConta(dados);

    // Mostrar também em um alerta
    Alert.alert("Conta Aberta com Sucesso!", dados);
  };
  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.title}>Banco React Native</Text>
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Nome:</Text>
        <TextInput
          style={styles.input}
          value={nomeTitular}
          onChangeText={(text) => setNomeTitular(text)}
          placeholder="Digite o nome completo"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Idade:</Text>
        <TextInput
          style={styles.input}
          value={idadeTitular}
          onChangeText={(text) => setIdadeTitular(text.replace(/[^0-9]/g, ""))}
          keyboardType="numeric"
          placeholder="Digite a idade"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Sexo:</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={sexo}
            onValueChange={(itemValue) => setSexo(itemValue)}
            style={styles.picker}
          >
            <Picker.Item label="Selecione o sexo" value="" />
            <Picker.Item label="Masculino" value="Masculino" />
            <Picker.Item label="Feminino" value="Feminino" />
            <Picker.Item label="Outro" value="Outro" />
          </Picker>
        </View>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Limite:</Text>
        <View style={styles.sliderContainer}>
          <Text style={styles.sliderValue}>R$ {limite.toFixed(2)}</Text>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={10000}
            step={100}
            value={limite}
            onValueChange={setLimite}
            minimumTrackTintColor="#1e90ff"
            maximumTrackTintColor="#d3d3d3"
          />
        </View>
      </View>

      <View style={styles.switchContainer}>
        <Text style={styles.label}>Estudante:</Text>
        <Switch
          value={estudante}
          onValueChange={setEstudante}
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={estudante ? "#1e90ff" : "#f4f3f4"}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleAbrirConta}>
        <Text style={styles.buttonText}>Abrir a conta</Text>
      </TouchableOpacity>

      {dadosConta ? (
        <View style={styles.dadosContainer}>
          <Text style={styles.dadosTitle}>Dados da Conta:</Text>
          <Text style={styles.dadosText}>{dadosConta}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#000",
  },
  container: {
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 40,
    borderRadius: 100,
    overflow: "hidden",
    borderWidth: 1,
  },
  switchContainer: {
    width: "100%",
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#fff",
  },
  separator: {
    marginVertical: 20,
    height: 1,
    width: "80%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "100%",
    height: 40,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    width: "100%",
    padding: 10,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  picker: {
    width: "100%",
    height: 50,
    padding: 10,
    borderRadius: 5,
  },
  slider: {
    width: "100%",
    height: 40,
  },
  sliderValue: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "green",
  },
  sliderContainer: {
    width: "100%",
    padding: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
  },
  button: {
    backgroundColor: "green",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  dadosContainer: {
    width: "100%",
    backgroundColor: "#f0f0f0",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  dadosTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  dadosText: {
    fontSize: 16,
    lineHeight: 24,
  },
});
