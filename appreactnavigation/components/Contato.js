import React from "react";
import { Text, ScrollView, StyleSheet, View, Button, TextInput, Modal, Pressable} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {useState} from 'react';
import styles from './Style';

export default function Contato() {
    var [Email, SetTextEmail] = useState('');
    var [Mensagem, SetTextMensagem] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const navigation = useNavigation();


    return (
        <View style={{flex: 1,  backgroundColor: '#353231'}}>
            <View>
                <Text style={styles.nav}>BIEBER ON</Text>
            </View>

            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                <Text style={[styles.titulo, {textAlign: 'center', margin: 20}]}>Contate nossa equipe</Text>        

                <View style = {styles.centralizar}> 
                    <Text style={styles.titulo2}>Email - acessoriajustin@gmail.com</Text>
                    <Text style={styles.titulo2}>Telefone - (22) 1234-5678</Text>
                    <Text style={styles.titulo2}>Caso queira, pode nos enviar uma mensagem com um feedback</Text>
                    <TextInput
                        placeholder = 'Digite sua mensagem'
                        placeholderTextColor="#ffffff"
                        style= {{
                        border: '3px solid #f4a7b7ff',
                        margin: 10,
                        marginBottom: 20,
                        padding: 3,
                        color: '#ffffff'
                        }}
                        value = {Mensagem}
                        onChangeText = {function(value){SetTextMensagem(value)}}
                    />
                    <View style = {{alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginRight: 70, marginLeft: 70}}>            
                        <Button
                            title='Enviar'
                            onPress={() => setModalVisible(true)}
                            color = '#f4a7b7ff'
                        />

                        <Button
                            title='Voltar'
                            onPress={() => navigation.navigate('Home')}
                            color = '#f4a7b7ff'
                        />
                    </View>
                </View>

            </View>

            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => { Alert.alert('Fechado')}}>
                

                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalText}>Mensagem enviada com sucesso!!</Text>
                        <Text style={styles.modalText}>Agradecemos pelo seu feedback e suporte.</Text>

                        <Pressable
                            style={[styles.button, styles.buttonClose]}
                            onPress={() => setModalVisible(!modalVisible)}>
                            <Text style={styles.textStyle}>Ok</Text>
                        </Pressable>
                    </View>
                </View>

            </Modal>
        </View>
    );
}