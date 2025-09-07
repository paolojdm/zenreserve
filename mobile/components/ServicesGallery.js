// mobile/components/ServicesGallery.js
import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const services = [
  {
    id: 1,
    nome: "Massaggio Rilassante",
    descrizione: "Rilassamento totale del corpo",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=300&h=200&fit=crop&crop=center",
    durata: "60 min"
  },
  {
    id: 2,
    nome: "Bagno Termale",
    descrizione: "Acque curative naturali",
    image: "https://www.acquatica.net/wp-content/uploads/2019/04/2-1.jpg",
    durata: "45 min"
  },
  {
    id: 3,
    nome: "Sauna Finlandese", 
    descrizione: "Purificazione con vapore",
    image: "https://immagini.arredocasafacile.it/anymoresicilia/PREDATO-WORLD/SAUNA%20FINLANDESE/SL6303%20-%20200x200cm%20king%20full/SAUNA%20FINLANDESE%20200x200%20INFRAROSSI%20%20CROMOTERAPIA%20OZONO%20BLUETOOTH%20CABINA%20VETRO%20-%20%20SS-TSL6304-6.jpg",
    durata: "30 min"
  },
  {
    id: 4,
    nome: "Trattamento Viso",
    descrizione: "Pulizia e idratazione profonda",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=300&h=200&fit=crop&crop=center",
    durata: "50 min"
  },
  {
    id: 5,
    nome: "Cromoterapia",
    descrizione: "Benessere attraverso i colori",
    image: "https://www.ilgiardinodeilibri.it/data/img/cromoterapia-viola.jpg", 
    durata: "40 min"
  }
];

export default function ServicesGallery() {
  const renderService = ({ item }) => (
    <View style={styles.serviceCard}>
      <Image source={{ uri: item.image }} style={styles.serviceImage} />
      <View style={styles.serviceInfo}>
        <Text style={styles.serviceName}>{item.nome}</Text>
        <Text style={styles.serviceDescription}>{item.descrizione}</Text>
        <View style={styles.durationContainer}>
          <Text style={styles.duration}>⏱️ {item.durata}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>🧘‍♀️ I nostri servizi</Text>
      <FlatList
        data={services}
        renderItem={renderService}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={width * 0.75 + 15}
        decelerationRate="fast"
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e4057',
    textAlign: 'center',
    marginBottom: 15,
  },
  listContainer: {
    paddingHorizontal: 10,
  },
  serviceCard: {
    width: width * 0.75,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginHorizontal: 7.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    overflow: 'hidden',
  },
  serviceImage: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  serviceInfo: {
    padding: 15,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e4057',
    marginBottom: 5,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#5a6c7d',
    marginBottom: 10,
    lineHeight: 18,
  },
  durationContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  duration: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
});