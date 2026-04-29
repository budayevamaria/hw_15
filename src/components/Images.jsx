import { useState, useEffect } from "react";
import axios from "axios";
import Image from "./Image";
import Loader from "./Loader";

function formatDate(date) {
  return date.toISOString().split("T")[0];
}

function getDateNDaysAgo(n) {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return formatDate(date);
}

export default function Images({ searchQuery }) {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_NASA_API_KEY;

  useEffect(() => {
    async function fetchImages() {
      try {
        setIsLoading(true);

        const isFullDate = /^\d{4}-\d{2}-\d{2}$/.test(searchQuery);

        if (searchQuery && !isFullDate) {
          setError("Please use YYYY-MM-DD format");
          setImages([]);
          setIsLoading(false);
          return;
        }

        setError("");

        let url = "";

        if (searchQuery) {
          url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${searchQuery}`;
        } else if (window.location.pathname === "/random") {
          url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&count=12`;
        } else {
          const endDate = getDateNDaysAgo(0);
          const startDate = getDateNDaysAgo(19);

          url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&start_date=${startDate}&end_date=${endDate}`;
        }

        const { data } = await axios.get(url);
        setImages((Array.isArray(data) ? data : [data]).reverse());
      } catch (error) {
        console.log(error);
        setError("Image not found");
      } finally {
        setIsLoading(false);
      }
    }
    fetchImages();
  }, [searchQuery]);

  if (error) {
    return <div className="text">{error}</div>;
  }

  return (
    <>
      {isLoading ? (
        <div className="loader-container">
          <Loader />
        </div>
      ) : (
        <div className="images-grid">
          {images.map(item => (
            <Image
              key={item.date}
              url={item.url}
              title={item.title}
              date={item.date}
              mediaType={item.media_type}
            />
          ))}
        </div>
      )}
    </>
  );
}
