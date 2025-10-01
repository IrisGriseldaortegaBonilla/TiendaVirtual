import { StyleSheet, Text, View, TextInput, ScrollView, TouchableHighlight } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Categoria from './Componentes/Categoria';
import Producto from './Componentes/Producto';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.buscador}>
        <FontAwesome5 name="search" size={20} color="#5a5a6dff" />
        <TextInput
          style={styles.textoBuscador}
          placeholder='Search'
          placeholderTextColor="#156537ff"
        ></TextInput>
      </View> 
      <View style={styles.contenedorCategoria}>
        <ScrollView horizontal>
        <Categoria nombreIc='home' texto='Home' ></Categoria>
        <Categoria nombreIc='bread-slice' texto='Android' ></Categoria>
        <Categoria nombreIc='android' texto='Android' ></Categoria>
        <Categoria nombreIc='car-side' texto='Cars' ></Categoria>
        <Categoria nombreIc='paint-brush' texto='Disign' ></Categoria>
        <Categoria nombreIc='book' texto='Books' ></Categoria>
        <Categoria nombreIc='biking' texto='Bikings' ></Categoria>
        <Categoria nombreIc='star-of-life' texto='Star of life' ></Categoria>
        <Categoria nombreIc='apple-alt' texto='iOS' ></Categoria>
        <Categoria nombreIc='coffee' texto='Coffee' ></Categoria>
        <Categoria nombreIc='bath' texto='Bath' ></Categoria>
        </ScrollView>
      </View>
      <ScrollView>
        <View style={styles.contenedorProductos}>
          <Producto
            imagen={require('./Imagenes/Camisa.jpeg')}
            precio='350'
            descripcion='Camisa'
            hora='10 hours ago'
          ></Producto>
          <Producto
            imagen={require('./Imagenes/Celular.jpeg')}
            precio='590'
            descripcion='Celular'
            hora='10 hours ago'
          ></Producto>
          <Producto
            imagen={require('./Imagenes/Parlante.jpeg')}
            precio='900'
            descripcion='Parlante'
            hora='23 hours ago'
          ></Producto>
          <Producto
            imagen={require('./Imagenes/Televisor.jpeg')}
            precio='27,000'
            descripcion='Televisor LG 55"'
            hora='12 hours ago'
          ></Producto>
          <Producto
            imagen={require('./Imagenes/ZapatosDeportivos.jpeg')}
            precio='499'
            descripcion='ZapatosDeportivos'
            hora='2 hours ago'
          ></Producto>

           <Producto
            imagen={require('./Imagenes/Carros.jpeg')}
            precio='22,000'
            descripcion='Carro deportivo'
            hora='12 hours ago'
          ></Producto>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  buscador: {
    flexDirection: "row",
    width: '90%',
    height: 50,
    alignItems: 'center',
    marginTop: 60,
    padding: 15,
    borderRadius: 20,
    backgroundColor: '#e2e1e1ff',
    alignSelf: 'center'
  },
  textoBuscador: {
    flex: 1,
    height: 45,
    color: "#7C7CFF",
    fontSize: 15,
    paddingLeft: 15,
  },
  contenedorCategoria: {
    height: 70,
    width: '95%',
    marginVertical: 15,
  },
  contenedorProductos: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  width: '100%',
  paddingHorizontal: 10,
}
});