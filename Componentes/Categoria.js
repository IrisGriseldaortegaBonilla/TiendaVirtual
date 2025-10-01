import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

function Categoria({nombreIc, texto}) {
  return (
    <View style={styles.container}>
      <FontAwesome5 style={styles.estilo} name={nombreIc} size={35} color="#7a60c7ff" />
      <Text style={styles.text}>{texto}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: 80,
    width: 100,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  text: {
    fontWeight:'bold',
    color:'#000000ff'
  }
})

export default Categoria;