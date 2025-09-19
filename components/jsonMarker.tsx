export interface Cinema {
    name: string;
    rating: number;
    formatted_address: string;
    geometry: {
        location: {
            lat: number;
            lng: number;
        }
  }
}

export interface Movie {
    title: string;
    year: number;
    director: string;
    genre: string;
}
