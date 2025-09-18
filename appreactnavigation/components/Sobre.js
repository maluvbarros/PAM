import React from "react";
import {View, Text, Image,  Pressable, ScrollView} from "react-native";
import { useNavigation } from '@react-navigation/native';
import styles from './Style';

export default function Sobre() {
  const navigation = useNavigation();

  return (
    <ScrollView style={{backgroundColor: '#f8b4c3'}}>
      <View>
        <Text style={styles.nav}>BIEBER ON</Text>
      </View>
        <Pressable
          onPress={() => navigation.navigate('Home')}
          style={[styles.botaoinicio, {alignSelf: 'flex-start', marginTop: 20, marginLeft: 20}]}>
          <Text style={styles.textobotao}>Voltar</Text>
        </Pressable>
      <Text style={[styles.newalbum, {border: '1px solid black', padding: 10}]}>Sobre</Text>

      <Text style={styles.subtitulo}>Gostaria de saber mais sobre Justin Bieber? Aqui é o lugar certo!</Text>
      
      <View style={{border: '1px solid black', margin: 15, padding: 15, backgroundColor: '#353231', borderRadius: 20}}>
        <Text style={styles.topicos}>O COMEÇO</Text>
        <Text style={styles.textosobre}>Justin Bieber nasceu em 1994 no Canadá e começou a cantar ainda criança.
          Sua mãe postava vídeos do mesmo no YouTube, onde foi descoberto pelo empresário Scooter Braun.
          Com o apoio do cantor Usher, ele assinou seu primeiro contrato musical em 2008
        </Text>
        <Image source={require('../assets/justinnovosobre.jpeg')} style={styles.imagemsobre}/>

        <Text style={styles.topicos}>SUA CARREIRA</Text>
        <Text style={styles.textosobre}>Seu primeiro hit foi "One Time", além do álbum "My World 2.0" (2010) e seu grande sucesso, "Baby",
          estes o tornaram um fenômeno global. Ao longo dos anos, Justin lançou álbuns de sucesso como Believe
          (2012), Purpose (2015) e Justice (2021), mostrando uma grande evolução musical e amadurecimento artístico, da qual encantaram
          ainda mais os fâs.
        </Text>
        <Image source={require('../assets/justincarreirasobre.jpeg')} style={styles.imagemsobre}/>

        <Text style={styles.topicos}>VIDA PESSOAL</Text>
        <Text style={styles.textosobre}>Apesar dos desafios da fama, Justin superou problemas pessoais e se tornou um símbolo de superação.
          Em 2018, casou-se com Hailey Bieber e passou a falar abertamente sobre saúde mental e espiritualidade.
          Hoje, é um dos artistas mais influentes da música pop mundial.
        </Text>
        <Image source={require('../assets/justinhaileysobre.jpeg')} style={styles.imagemsobre}/>
      </View>
    </ScrollView>
  );
}