
import React, { useState } from 'react';
import {
    View, Text, TextInput, Button, Alert, ScrollView, KeyboardAvoidingView, Platform,
    TouchableWithoutFeedback, Keyboard
} from 'react-native';

const API_URL = "http://177.190.80.56/api/Employees"

function validar(values) {
    const e = {};
    if (!values.Nome?.trim()) e.Nome = "Nome Obrigatório";
    if (!values.CPF.trim()) e.CPF = "Cpf Obrigatório";
    if (!values.Email.trim()) e.Email = "Email Obrigatório";
    if (!values.DataNascimento.trim()) e.DataNascimento = "DataNascimento Obrigatório";
    if (!values.Cargo.trim()) e.Cargo = "Cargo Obrigatório";
    return e;

}

export default function CadastroBasico() {
    //estados para armazenar os valores, erros e se o componente foi "tocado"
    const [values, setValues] = useState({
        Nome: "", CPF: "", Email: "", DataNascimento: "", Cargo: ""
    });
    const [touched, setTouched] = useState({});
    const [errors, setErrors] = useState({})
    const [subminting, setSubmiting] = useState(false)

    function setField(field, val) {
        setValues(v => ({ ...v, [field]: val }))
    }
    function tocar(field) {
        setTouched(t => ({ ...t, [field]: true }))
    }
    
  async  function handleSubmnit(){
        const e = validar(values);
        setTouched({
            Nome: true, CPF: true, Email: true, DataNascimento: true, Cargo: true
        });
        setErrors(e);
        if (Object.keys(e).length) {return;} 
        try{
            const isoData = new Date(values.DataNascimento + "T00:00:00Z").toISOString();
            const payload ={
                nome: values.Nome.trim(),
                cpf: values.CPF.trim(),
                email: values.Email.trim(),
                dataNascimento: isoData,
                cargo: values.Cargo.trim()
            };

            const resp = await fetch(API_URL, {
                method: "POST",
                headers:{"Content-Type": "application/json"},
                body: JSON.stringify(payload)
            });
            if (!resp.ok){
                throw new Error(`Erro ${resp.status}`);

            }
            Alert.alert("Dados Cadastrados com sucesso");
            
        }catch(err){
            console.log("Erro", err);
            Alert.alert("Erro ao salvar");
        }
        finally{
            setSubmiting(false)
        }
    

    }

    const show = f => touched[f] && errors[f];

   

  

    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, paddingTop: 60 }}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
                    <Text>Nome</Text>
                    <TextInput
                        value={values.Nome}
                        onChangeText={(v) => setField("Nome", v)}
                        onBlur={() => tocar("Nome")}
                        placeholder='Nome Completo'
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8 , borderBlockColor: show("Nome") ? "red": "#ccc" }}>
                    </TextInput>
                    {show("Nome") ? <Text style={{color: 'red'}}>{errors.Nome}</Text> : null}
                    <Text>CPF</Text>
                    <TextInput
                        value={values.CPF}
                        keyboardType='numeric'
                        maxLength={11}
                        onChangeText={(v) => setField("CPF", v)}
                        onBlur={() => tocar("CPF")}
                        placeholder='Informe o CPF'
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8 , borderBlockColor: show("CPF") ? "red": "#ccc"}}>
                    </TextInput>
                     {show("CPF") ? <Text style={{color: 'red'}}>{errors.Nome}</Text> : null}
                    <Text>Email</Text>
                    <TextInput
                        value={values.Email}
                        onChangeText={(v) => setField("Email", v)}
                        onBlur={() => tocar("Email")}
                        placeholder='Informe o email'
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8 , borderBlockColor: show("Email") ? "red": "#ccc"}}>
                    </TextInput>
                        {show("Email") ? <Text style={{color: 'red'}}>{errors.Nome}</Text> : null}
                    <Text>Data Nascimento - yyyy-MM-dd</Text>
                    <TextInput
                        value={values.DataNascimento}
                        onChangeText={(v) => setField("DataNascimento", v)}
                        onBlur={() => tocar("DataNascimento")}
                        placeholder='Data de Nascimento'
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8,  borderBlockColor: show("DataNascimento") ? "red": "#ccc" }}>
                    </TextInput>
                      {show("DataNascimento") ? <Text style={{color: 'red'}}>{errors.Nome}</Text> : null}
                    <Text>Cargo</Text>
                    <TextInput
                        value={values.Cargo}
                        onChangeText={(v) => setField("Cargo", v)}
                        onBlur={() => tocar("Cargo")}
                        placeholder='informe o cargo'
                        style={{ borderWidth: 1, padding: 10, borderRadius: 8 ,
                             borderBlockColor: show("Cargo") ? "red": "#ccc"
                        }}>
                    </TextInput>
                       {show("Cargo") ? <Text style={{color: 'red'}}>{errors.Nome}</Text> : null} 
                       <Button onPress={handleSubmnit} title={subminting ? "Enviando" : "Salvar"} ></Button>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    )


}