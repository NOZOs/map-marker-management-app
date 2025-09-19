import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

import movieData from '@/assets/movie.json';
import { Movie } from '@/components/jsonMarker';

export default function Detail() {

  const { cinemaName, cinemaAddress, cinemaRating, cinemaLat } = useLocalSearchParams();

  const [movie, setMovies] = useState<Movie[]>([]);

  const moviePosted = () => {

    let filteredMovies: Movie[] = [];
    
    //Hk island cinema
    if (Number(cinemaLat) < 22.290703) {
      return <Text style={styles.textStyle}>No movies available</Text>;
    }

    //NT cinema
    else if (Number(cinemaLat) > 22.355336) {
      filteredMovies = movie.filter((movie) => movie.title === "Nnenu Limited Story");
    }

    //kowloon cinema
    else {
      filteredMovies = movie.filter((movie) => movie.title === "Polyu");
    }

    return (
      <View>
        {filteredMovies.map((movie, index) => (
          <View key={index}>
            <Text style={styles.movieTitle}>{movie.title}</Text>
            <Text >Year: {movie.year}</Text>
            <Text >Director: {movie.director}</Text>
            <Text >Genre: {movie.genre}</Text>
          </View>
        ))}
      </View>
    );
  }

  //import cinema data from json to state
  useEffect(() => {
    setMovies(movieData as Movie[]);
  }, []);

    return (
      <SafeAreaView>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">{cinemaName}</ThemedText>
        </ThemedView>
        <Text style={styles.textStyle}>{cinemaAddress}</Text>
        <Text style={styles.textStyle}>Rating: {cinemaRating} / 5 </Text>
        <Text style={styles.textStyle}>Movies: </Text>
        {moviePosted()}
      </SafeAreaView>
    );
  }

const styles = StyleSheet.create({
    titleContainer: {
      backgroundColor: 'pink',
      flexDirection: 'row',
      gap: 8,
      fontSize: 10,
    },
    textStyle: {
      fontSize: 30,
    },
    
    movieTitle: {
      fontSize: 24,
    }
  });