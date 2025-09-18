import React from 'react';
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },

  nav: {
    color: '#353231',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 22,
    padding: 10,
    backgroundColor: '#f8b4c3',
    marginTop: 0,
    border: '1px solid black'
  },

  img: {
    width: 200,
    height: 200,
    borderRadius: '50%'
  },

  botaoinicio: {
    backgroundColor: '#353231',
    padding: 8,
    borderRadius: 10,
  },

  textobotao: {
    color: '#f4a7b7ff',
    fontWeight: 'bold',
    fontSize: 20
  },

  swaghome: {
    color: '#fff',
    fontStyle: 'italic',
    fontSize: 20,
    marginTop: 30,
    marginBottom: 30,
    marginRight: 10,
    marginLeft: 10
  },

  //produtos

  itens: {
    backgroundColor: '#f4a7b7ff',
    color: '#ffffff',
    border: '1.2px solid black',
    margin: 5,
    padding:'6px',
    alignItems: 'center',
  },

  grupo: {
    flexDirection: 'row'
  },

  imgmusica: {
    width: 300,
    height: 300,
  },

  centralizar: {
    justifyContent: 'center',
    marginLeft: 15,
  },
  
  texto:{
    color: '#353231',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: '20px'
  },

  preco:{
    color: '#353231',
    fontSize: 16,
    marginBottom: '20px',
    fontStyle: 'italic'
  },

  newalbum: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: '20px',
    marginBottom: '20px'
  },

  textonewalbum: {
    fontSize: '20px',
    textAlign: 'center',
    marginBottom: '20px'
  },

   textonewalbum2: {
    fontSize: '20px',
    textAlign: 'center',
    marginBottom: '20px',
    fontStyle: 'italic'
  },

  bordinha: {
    marginLeft: '20px',
    marginRight: '20px'
  },

  //contato
    titulo: {
      color: '#ffffff',
      fontWeight: 'bold',
      fontSize: 25,
      marginTop: 10
    },

    titulo2: {
      color: '#ffffff',
      fontWeight: 'bold',
      fontSize: 15,
      marginTop: 10,
      textAlign: 'center',
      borderTop: '1px solid #ffffff',
      paddingTop: 10
    },

    modalText: {
      marginBottom: 15,
      textAlign: 'center',
      fontWeight: 'bold'
    },

    modalView: {
      margin: 20,
      backgroundColor: 'white',
      borderRadius: 20,
      padding: 35,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5
    },

    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    },

    button: {
      borderRadius: 20,
      border: '2px solid #000',
      padding: 10,
      elevation: 2
    },

    buttonClose: {
      backgroundColor: '#000000'
    },
    
    textStyle: {
      color: 'white',
      fontWeight: 'bold',
      textAlign: 'center'
    },

    //sobre
    subtitulo: {
      fontSize: 20,
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '20px',
      marginBottom: '20px',
      fontStyle: 'italic',
      marginLeft: 20
    },

    topicos: {
      fontSize: 25,
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '20px',
      marginBottom: '20px',
      fontStyle: 'italic',
      marginLeft: 20,
      color: '#fff'
    },

    textosobre: {
      color: '#fff',
      fontSize: 15,
    },

    imagemsobre: {
      width: 'auto',
      height: 400,
      borderRadius: 20,
      marginTop: 20,
      marginBottom: 20
    }

});