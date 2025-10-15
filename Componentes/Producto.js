// Importamos los componentes necesarios de React Native
import { StyleSheet, Text, View, Image, TouchableHighlight } from 'react-native'
// Importamos React y el hook useState para manejar el estado
import React, {useState} from 'react'
// Importamos los íconos de AntDesign
import AntDesign from '@expo/vector-icons/AntDesign';

// Componente funcional "Producto"
// Recibe props: imagen, precio, descripción y hora
function Producto(props) {

  // Estado para controlar si el producto está "likeado" (favorito) o no
  const [liked, setLiked] = useState(false);

  return (
    // Contenedor principal del producto
    <View style={styles.productcontainer}>

      {/* Vista para mostrar la imagen del producto */}
      <View style={styles.imagenview}>
        <Image style={styles.image} source={props.imagen} />
      </View>

      {/* Vista para la información (precio, descripción, hora, like) */}
      <View style={styles.infoview}>

        {/* Primera fila: precio y botón de "me gusta" */}
        <View style={styles.infoview2}>
          {/* Precio */}
          <Text style={styles.price}>C${props.precio}</Text>

          {/* Botón con ícono de corazón (like) */}
          <TouchableHighlight
            style={styles.heart}
            underlayColor="transparent"   // evita que se vea un color feo al presionar
            onPress={() => setLiked(!liked)} // cambia el estado liked cuando se toca
          >
            {/* Ícono de corazón: rojo si está likeado, gris si no */}
            <AntDesign name="heart" size={24} color={liked ? 'red' : 'gray'}  />
          </TouchableHighlight>
        </View>

        {/* Segunda fila: descripción y hora */}
        <View style={styles.infoview3}>
          <Text style={styles.descr}>{props.descripcion}</Text>
          <Text style={styles.hour}>{props.hora}</Text>
        </View>
      </View>
    </View>
  )
}

// Estilos para el componente Producto
const styles = StyleSheet.create({
  // Estilo del contenedor principal del producto
  productcontainer: {
    width: '48%',          // ocupa la mitad del ancho (para ir en 2 columnas)
    backgroundColor: '#fff',
    borderRadius: 10,      // bordes redondeados
    marginBottom: 15,      // espacio debajo de cada producto
    padding: 10,           // espacio interno
    // Sombra (para Android + iOS)
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,          // sombra en Android
  },

  // Contenedor de la imagen
  imagenview: {
    flex: 3,
    alignSelf: 'center',
  },

  // Contenedor de la información (precio, descripción, hora, like)
  infoview: {
    flex: 2,
    justifyContent: 'space-between',
    height: 100,
  },

  // Fila con precio y corazón (like)
  infoview2: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },

  // Fila con descripción y hora
  infoview3: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  // Estilo del precio
  price: {
    fontWeight: 'bold',
    fontSize: 20,
  },

  // Estilo de la descripción
  descr: {
    fontSize: 15,
  },

  // Estilo de la hora
  hour: {
    fontSize: 13,
    color: '#a3a3a3d8'   // gris clarito
  },

  // Estilo de la imagen del producto
  image: {
    width: 150,
    height: 150,
    borderRadius: 10,    // bordes redondeados en la imagen
  },
})

export default Producto;
