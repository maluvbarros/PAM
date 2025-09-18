import React from "react";
import {View, Text, Button, StyleSheet, FlatList, Image} from "react-native";
import { ScrollView } from "react-native-web";
import styles from './Style';

export default function Produto() {
    const produtos = [
      {id: '1', title: 'SWAG 2LP', imagem: require('../assets/vinilswag.webp'), preco: 'R$227,90'},
      {id: '2', title: 'Anyone / Holy 12 Single', imagem: require('../assets/vinilanyone.webp'), preco: 'R$65,90'},
      {id: '3', title: 'Justice Standard 2LP', imagem: require('../assets/viniljustice.webp'), preco: 'R$135,90'},
      {id: '4', title: 'Yummy x drew house', imagem: require('../assets/vinilyummy.webp'), preco: 'R$55,90'},
      {id: '5', title: 'Changes Vinyl', imagem: require('../assets/vinilchanges.webp'), preco: 'R$135,90'}
    ];
    
  return (
    <ScrollView style={{backgroundColor: '#f8b4c3'}}>
      <View>
        <Text style={styles.nav}>BIEBER ON</Text>
      </View>

      <Text style={styles.newalbum}>NOVO LANÇAMENTO</Text>
      <Text style={styles.textonewalbum}>Nosso icone do pop está de volta de seu hiatus com seu novo album SWAG, da qual alcançou 1º lugar na Billboard 200!!</Text>
      <Text style={styles.textonewalbum2}>Reserve já o seu vinil de "SWAG" para nao perder!!!</Text>

      <FlatList
          style={styles.bordinha}
          data={produtos} 
          renderItem={({item})=> 

          <View style = {styles.itens}>
            <Image source = {item.imagem} style = {styles.imgmusica}/>
            <View style = {styles.centralizar}> 
              <Text style = {styles.texto}>{item.title}</Text>
              <Text style={styles.preco}>{item.preco}</Text>
            </View>
          </View>
        }/>

    </ScrollView>
  );
}