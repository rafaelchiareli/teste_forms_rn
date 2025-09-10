import React, { useState } from 'react';
import { Alert, Button, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { useForm, Controller } from 'react-hook-form'

const API_URL = "http://0.0.0.0:5221/api/Employees"
function somenteDigitos(str) {
    return (str || "").replace(/\D/g, "");
}
// Função para validar CPF com algoritmo oficial
function validarCPF(cpf) {
    cpf = somenteDigitos(cpf);
    if (!cpf || cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
    let soma = 0, resto;
    // Primeiro dígito verificador
    for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i - 1, i), 10) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10), 10)) return false;
    // Segundo dígito verificador
    soma = 0;
    for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i - 1, i), 10) * (12 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    return resto === parseInt(cpf.substring(10, 11), 10);
}
export default function CadastroRHF() {
    const { control, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
        defaultValues: {
            Nome: "", CPF: "", Email: "", DataNascimento: "", Cargo: ""
        }, mode: "onBlur"
    });

   async function onSubmit(data) {
        
         
          try {
              const isoData = new Date(data.DataNascimento + "T00:00:00Z").toISOString();
               
              const payload = {
                  nome: data.Nome,
                  cpf: data.CPF,
                  email: data.Email,
                  data: isoData,
                  cargo: data.Cargo
              };
   console.log('payload',payload);
      const resp = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
              const text = await resp.text(); // lê sempre a resposta crua
  
              // logs pra debug
              console.log("Status da API:", resp.status);
              console.log("Resposta da API (raw):", text);
  
              // tenta parsear como JSON (se for válido)
              try {
                  const json = JSON.parse(text);
                  console.log("Resposta da API (JSON):", json);
              } catch {
                  console.log("Resposta não é JSON válido.");
              }
  
              if (!resp.ok) {
                  throw new Error(`Erro ${resp.status}: ${text}`);
              }
  
              Alert.alert("Sucesso", "Funcionário cadastrado!");
             
          } catch (err) {
              console.error("Erro no fetch:", err);
              Alert.alert("Erro ao salvar", String(err.message || err));
          } 
      }
    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, marginTop: 60 }}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView contentContainerStyle={{ padding: 16, rowGap: 12 }}>
                    <Text>Nome</Text>
                    <Controller
                        control={control}
                        name="Nome"
                        rules={{ required: "Nome obrigatório" }}
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                placeholder='Informe o nome'
                                 style={{borderWidth: 1, padding: 11, borderRadius: 6}}
                            />
                        )}
                    />
                    {errors.Nome  && <Text style={{color: 'red'}}>{errors.Nome.message}</Text>}
                    <Text>CPF</Text>
                    <Controller
                        control={control}
                        name="CPF"
                        rules={{
                            required: "CPF obrigatório",
                            validate: (v) => validarCPF(v)
                                || "CPF Inválido"
                        }}
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                               
                                placeholder='somente numeros'
                                 style={{borderWidth: 1, padding: 11, borderRadius: 6}}
                            />
                        )}
                    />
                        {errors.CPF  && <Text style={{color: 'red'}}>{errors.CPF.message}</Text>}
                    <Text>Email</Text>
                    <Controller
                        control={control}
                        name="Email"
                        rules={{
                            required: "Email obrigatório",
                            pattern: {value: /\S+@\S+\S.\S+$/, message: "Email inválido"}
                           
                        }}
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                           

                                placeholder='seuemail@example.com'
                                 style={{borderWidth: 1, padding: 11, borderRadius: 6}}
                            />
                        )}
                    />
                      {errors.Email  && <Text style={{color: 'red'}}>{errors.Email.message}</Text>}
                     <Text>DataNascimento</Text>
                    <Controller
                        control={control}
                        name="DataNascimento"
                        rules={{ required: "DataNascimento obrigatório" }}
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                placeholder='yyyy-mm-dd'
                                 style={{borderWidth: 1, padding: 11, borderRadius: 6}}
                            />
                        )}
                    />
                      {errors.DataNascimento  && <Text style={{color: 'red'}}>{errors.DataNascimento.message}</Text>}
                     <Text>Cargo</Text>
                    <Controller
                        control={control}
                        name="Cargo"
                        rules={{ required: "Cargo obrigatório" }}
                        render={({ field: { onChange, onBlur, value } }) => (
                            <TextInput
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                placeholder='informe o cargo'
                                style={{borderWidth: 1, padding: 11, borderRadius: 6}}
                            />
                        )}
                    />
                     {errors.Cargo  && <Text style={{color: 'red'}}>{errors.Cargo.message}</Text>}
                    <Button title="Salvar 2" onPress={handleSubmit(onSubmit)}  />
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>

    )





}