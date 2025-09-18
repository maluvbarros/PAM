import { StatusBar } from 'expo-status-bar';
import React from "react";
import { View, ScrollView, Text, Pressable, StyleSheet, Image, FlatList } from "react-native";
import { useNavigation } from '@react-navigation/native';
import styles from './Style';
import StackF from './Stack';

export default function Home() {
    const navigation = useNavigation();

    return (
        <ScrollView style={{backgroundColor: '#f8b4c3'}}>
            <View>
                <Text style={styles.nav}>BIEBER ON</Text>
            </View>

            <View style={{ alignItems: 'center', marginTop: 20 }}>
                <Image source={require('../assets/justin.jpeg')} style={styles.img} />
            </View>

            <Image source={require('../assets/swaghome.jpeg')} style={{height: 200, width:'auto', marginTop: 40}}/>

            <View style={{backgroundColor: '#353231', paddingBottom: 50}}>
                <View>
                    <Text style={styles.swaghome}> O lançamento de seu mais novo album "SWAG" está sendo um sucesso, o lançamento desse album foi uma surpresa pois o mesmo foi lançado sem aviso prévio, porém o cantor deixou varias dicas sobre, sendo o sétimo album de estúdio do cantor e o primeiro depois de 4 anos em hiatus</Text>
                    <Image source={require('../assets/showhome.jpeg')} style={{height: 300, width: 'auto', margin: 10}} />
                </View>

                <View>
                    <Text style={styles.swaghome}> O album conta com 21 músicas, com letras que contam sobre acontecimentos da vida do cantor e com diversas dedicatorias para sua esposa (Hailey Bieber) e seu filho, esse album representa uma fase mais madura do cantor, abordando também espiritualidade e crescimento emocional</Text>
                    <Image source={require('../assets/justinhaileyhome.jpeg')} style={{height: 300, width: 'auto', margin: 10}} />
                </View>
            </View>

            <Text style={[styles.textonewalbum2, {marginTop: 30, marginBottom: 30}]}> Deseja saber mais sobre?</Text>

            <View style={{flexDirection: 'row', justifyContent: 'space-between', marginLeft: 50, marginRight: 50, marginBottom: 60}}>
                <Pressable 
                    onPress={() => navigation.navigate('Contato')}
                    style={styles.botaoinicio}>
                    <Text style={styles.textobotao}>Contato</Text>
                </Pressable>

                <Pressable 
                    onPress={() => navigation.navigate('Sobre')}
                    style={styles.botaoinicio}>
                    <Text style={styles.textobotao}>Mais sobre Justin</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}