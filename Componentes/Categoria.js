// Importamos los componentes básicos de React Native
import { StyleSheet, Text, View } from 'react-native'
// Importamos React para poder crear componentes
import React from 'react'
// Importamos el paquete de iconos FontAwesome5 desde Expo
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

// Definimos el componente funcional "Categoria"
// Recibe dos props: 
//  - nombreIc -> nombre del ícono que se mostrará (por ejemplo "home", "user", etc.)
//  - texto -> el texto que acompaña al ícono
function Categoria({nombreIc, texto}) {
  return (
    // Contenedor principal con estilos aplicados
    <View style={styles.container}>
      {/* Ícono usando FontAwesome5. 
          El nombre se pasa dinámicamente con la prop nombreIc */}
      <FontAwesome5 
        style={styles.estilo} 
        name={nombreIc} 
        size={35} 
        color="#7a60c7ff" 
      />

      {/* Texto debajo del ícono */}
      <Text style={styles.text}>{texto}</Text>
    </View>
  )
}

// Definición de los estilos que se usarán en el componente
const styles = StyleSheet.create({
  // Estilo para el contenedor principal
  container: {
    height: 80,          // alto del contenedor
    width: 100,          // ancho del contenedor
    backgroundColor: '#fff', // color de fondo blanco
    alignItems: 'center',    // centra el contenido horizontalmente
  },
  // Estilo para el texto debajo del ícono
  text: {
    fontWeight:'bold',   // texto en negrita
    color:'#000000ff'    // color negro
  }
})

// Exportamos el componente para que pueda usarse en otros archivos
export default Categoria;
