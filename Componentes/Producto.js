import { StyleSheet, Text, View, Image, TouchableHighlight } from 'react-native'
import React, {useState} from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';

function Producto(props) {

  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.productcontainer}>
      <View style={styles.imagenview}>
        <Image style={styles.image} source={props.imagen} />
      </View>
      <View style={styles.infoview}>
        <View style={styles.infoview2}>
          <Text style={styles.price}>C${props.precio}</Text>
          <TouchableHighlight
            style={styles.heart}
            underlayColor="transparent"
            onPress={() => setLiked(!liked)}
          >
            <AntDesign name="heart" size={24} color={liked ? 'red' : 'gray'}  />
          </TouchableHighlight>
        </View>
        <View style={styles.infoview3}>
          <Text style={styles.descr}>{props.descripcion}</Text>
          <Text style={styles.hour}>{props.hora}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  productcontainer: {
  width: '48%',
  backgroundColor: '#fff',
  borderRadius: 10,
  marginBottom: 15,
  padding: 10,
  shadowColor: "#000",
  shadowOffset: {
    width: 0,
    height: 2
  },
  shadowOpacity: 0.2,
  shadowRadius: 4,
  elevation: 4,
},
  imagenview: {
    flex: 3,
    alignSelf: 'center',
  },
  infoview: {
    flex: 2,
    justifyContent: 'space-between',
    height: 100,
  },
  infoview2: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  infoview3: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 10,

  },
  price: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  descr: {
    fontSize: 15,
  },
  hour: {
    fontSize: 13,
    color: '#a3a3a3d8'
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  
})

export default Producto;