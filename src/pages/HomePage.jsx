import { useState, useEffect } from "react";
import { Link } from "react-router";
import axios from "axios";
import Loader from "../components/Loader";

export default function HomePage() {
  const [todaysImage, setTodaysImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_NASA_API_KEY;

  useEffect(() => {
    async function fetchTodaysImage() {
      try {
        setIsLoading(true);

        const today = new Date().toISOString().split("T")[0];

        const { data } = await axios.get(
          `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${today}`
        );

        setTodaysImage(data);
        console.log(data);
      } catch (error) {
        console.log(error);
        setError("Image not found");
      } finally {
        setIsLoading(false);
      }
    }
    fetchTodaysImage();
  }, []);

  return (
    <div className="home">
      <div className="container">
        <div className="page-title">Discover the cosmos! </div>
        <div className="text">
          Astronomy Picture of the Day (APOD) is originated, written, coordinated, and edited since
          1995 by Robert Nemiroff and Jerry Bonnell. The APOD archive contains the largest
          collection of annotated astronomical images on the internet.
        </div>
        <div className="text">
          Each day a different image or photograph of our fascinating universe is featured, along
          with a brief explanation written by a professional astronomer.
        </div>
        <div className="text">
          Acknowledgement: The Astronomy Picture of the Day (APOD) is based upon work supported by
          NASA under award No. 80NSSC17M0076. Any opinions, findings, and conclusions or
          recommendations expressed in this material are those of the author(s) and do not
          necessarily reflect the views of the National Aeronautics and Space Administration.
        </div>

        <div className="apod-title">Today's picture </div>
        {isLoading ? (
          <div className="loader-container">
            <Loader />
          </div>
        ) : error ? (
          <p className="text">{error}</p>
        ) : todaysImage ? (
          <div className="todaysimage-item">
            <img src={todaysImage.url} className="todaysimage-img" />
            <div className="todaysimage-body">
              <div className="todaysimage-title">{todaysImage.title}</div>
              <div className="todaysimage-date">{todaysImage.date}</div>
              <div className="todaysimage-explanation">{todaysImage.explanation}</div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
