import React, { useState } from 'react';
import { Alert, Button, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';

const API_URL = "http://0.0.0.0:5221/api/Employees"

function validar(values) {
    const e = {};
    if (!values.Nome.trim()) e.Nome = "O campo nome é obrigatório";
    if (!values.Email.trim()) e.Email = "O campo email é obrigatório";
    if (!values.CPF.trim()) e.CPF = "O campo CPF é obrigatório";
    if (!values.DataNascimento.trim()) e.DataNascimento = "O campo DataNascimento é obrigatório";
    if (!values.Cargo.trim()) e.Cargo = "O campo Cargo é obrigatório";
    return e;
}

export default function CadastroBasico() {

    const [values, setValues] = useState({
        Nome: "", CPF: "", Email: "", DataNascimento: "", Cargo: ""
    });
    const [touched, setTouched] = useState({});
    const [errors, setErrors] = useState({});
    const [isSubminting, setIsSubmiting] = useState(false);

    function setField(field, val) {
        setValues(v => ({ ...v, [field]: val }));
    }
    function tocar(field) {
        setTouched(t => ({ ...t, [field]: true }))
    }

    const show = f => touched[f] && errors[f];

    async function handleSubmit() {
        const e = validar(values);
        setTouched({
            Nome: true, CPF: true, Email: true, DataNascimento: true, Cargo: true
        });
        setErrors(e);
        if (Object.keys(e).length) {

            return;
        };
        try {
            const isoData = new Date(values.DataNascimento + "T00:00:00Z").toISOString();

            const payload = {
                nome: values.Nome,
                cpf: values.CPF,
                email: values.Email,
                dataNascimento: isoData,
                cargo: values.Cargo
            };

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
            setValues({ Nome: "", Cpf: "", Email: "", DataNascimento: "", Cargo: "" });
            setTouched({});
            setErrors({});
        } catch (err) {
            console.error("Erro no fetch:", err);
            Alert.alert("Erro ao salvar", String(err.message || err));
        } finally {
            setSubmitting(false);
        }





    }

    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, marginTop: 60 }}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
                    <Text>Nome</Text>
                    <TextInput
                        value={values.Nome}
                        onChangeText={(t) => setField("Nome", t)}
                        onBlur={() => tocar("Nome")}
                        placeholder='Nome completo'
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8, borderColor: show("Nome") ? 'red' : "#ccc" }} />
                    {show("Nome") ? <Text style={{ color: 'red' }}>{errors.Nome}</Text> : null}
                    <Text>CPF</Text>
                    <TextInput
                        value={values.CPF}
                        onChangeText={(t) => setField("CPF", t)}
                        onBlur={() => tocar("CPF")}
                        placeholder='Somente números'
                        keyboardType='numeric'
                        maxLength={11}
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8, borderColor: show("CPF") ? 'red' : "#ccc" }} />
                    {show("CPF") ? <Text style={{ color: 'red' }}>{errors.CPF}</Text> : null}
                    <Text>Email</Text>
                    <TextInput
                        value={values.Email}
                        onChangeText={(t) => setField("Email", t)}
                        onBlur={() => tocar("Email")}
                        placeholder='Informe o e-mail'
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8, borderColor: show("Email") ? 'red' : "#ccc" }} />
                    {show("Email") ? <Text style={{ color: 'red' }}>{errors.Email}</Text> : null}
                    <Text>Data de Nascimento</Text>
                    <TextInput
                        value={values.DataNascimento}
                        onChangeText={(t) => setField("DataNascimento", t)}
                        onBlur={() => tocar("DataNascimento")}
                        placeholder='Formato: yyyy-MM-dd'
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8, borderColor: show("DataNascimento") ? 'red' : "#ccc" }} />
                    {show("DataNascimento") ? <Text style={{ color: 'red' }}>{errors.DataNascimento}</Text> : null}
                    <Text>Cargo</Text>
                    <TextInput
                        value={values.Cargo}
                        onChangeText={(t) => setField("Cargo", t)}
                        onBlur={() => tocar("Cargo")}
                        placeholder='Informe o Cargo'
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8, borderColor: show("Cargo") ? 'red' : "#ccc" }} />
                    {show("Cargo") ? <Text style={{ color: 'red' }}>{errors.Cargo}</Text> : null}

                    <Button title="Salvar" onPress={handleSubmit} />

                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}

