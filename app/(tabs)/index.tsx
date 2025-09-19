import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';
import MapView, { Callout, CalloutSubview, Marker } from 'react-native-maps';


import cinemaData from '@/assets/cinema.json';
import { Cinema } from '@/components/jsonMarker';

export default function App() {
  
  const router = useRouter();

  //state for cinema data
  const [cinema, setCinemas] = useState<Cinema[]>([]);

  //import cinema data from json to state
  useEffect(() => {
    setCinemas(cinemaData as Cinema[]);
  }, []);

  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map}
        //set initial region
        initialRegion={{
          latitude: 22.3193,
          longitude: 114.1694,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
      >
        
        {cinema.map((cinema, index) => {
          //marker for each cinema
          return (
            <Marker
              key={index}
              coordinate = {{
              latitude :cinema.geometry.location.lat,
              longitude : cinema.geometry.location.lng,
              }}
              title={cinema.name}
              description={cinema.formatted_address}
            >
            <Image 
              source={require('@/assets/images/film.png')}
              style={styles.markerImage}
            />
            <Callout style={styles.markerCallout} >
                <CalloutSubview
                // Show detail of the cinema
                onPress={() => {
                console.log('Detail Clicked')
                router.push({
                  pathname: '/(tabs)/(detail)/detail',
                  params: {
                    cinemaName: cinema.name,
                    cinemaAddress: cinema.formatted_address,
                    cinemaRating: cinema.rating,
                    cinemaLat: cinema.geometry.location.lat,
                  }
                })
                }}
                >
                <Text style={styles.calloutText}>
                  {cinema.name}
                </Text>
                <Button
                  title="Detail"
                  color="blue"
                />
                </CalloutSubview>
              </Callout>
            </Marker>
        );
      })}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerImage: {
    width: 30,
    height: 30,
  },
  markerCallout: {
    width: 150,
    height: 70,
  },
  calloutText: {
    fontSize: 16,
    alignItems: 'center',
    textAlign: 'center',
  },
});