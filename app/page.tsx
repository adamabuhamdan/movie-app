"use client";

import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import { API_URL, IMAGE_PATH } from "@/constants";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";

export default function Home() {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchMovies = async (query = "") => {
    try {
      const response = await fetch(
        query 
          ? `${API_URL}/search/movie?query=${encodeURIComponent(query)}` 
          : `${API_URL}/discover/movie`,
        {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDP_API_KEY}`,
          },
        }
      );
      const data = await response.json();
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  // Initial fetch when component mounts
  useEffect(() => {
    fetchMovies(searchTerm);
  }, []); // Empty dependency array means this runs once on mount

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMovies(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]); // This effect runs when searchTerm changes

  return (
    <>
      <HeroSection movies={movies.slice(0, 5)} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="flex flex-col m-10 mt-0">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-alabaster mb-3">
            {searchTerm ? `Search Results for "${searchTerm}"` : "Popular Movies"}
          </h2>
          <p className="text-lg text-santas-gray">Discover the most popular movies of all time</p>
        </div>
     

      <div className="grid grid-cols-5 gap-6">
        {movies.map((movie) => (
          <div key={movie.id} className="group">
            <div className="relative overflow-hidden cursor-pointer rounded-xl">
              <Image
                className="group-hover:scale-110 duration-500 h-full w-full object-cover"
                src={movie.poster_path ? `${IMAGE_PATH}${movie.poster_path}` : "/placeholder-img.svg"}
                width={250}
                height={250}
                alt={movie.title}
              />

              <div className="absolute top-3 right-3 flex items-center gap-1 rounded-xl bg-black/70 px-2.5 py-1 backdrop-blur-sm">
                <Star className="h-3.5 w-3.5 text-saffron fill-saffron" />
                <span className="text-xs font-medium text-alabaster">{movie.vote_average.toFixed(1)}</span>
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-woodsmoke/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 px-4 opacity-0 group-hover:opacity-100">
                <p className="text-sm text-alabaster line-clamp-4 text-center">{movie.overview}</p>
              </div>
            </div>
            <div className="mt-3 px-1">
              <h3 className="text-lg font-bold transition-colors group-hover:text-red-500">{movie.title}</h3>
              <p className="text-sm text-santas-gray">{movie.release_date?.split("-")[0]}</p>
            </div>
          </div>
        ))}
      </div>
      </div> 
    </>
  );
}