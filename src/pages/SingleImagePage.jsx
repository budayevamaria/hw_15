import { useState, useEffect } from "react";
import { useParams } from "react-router";
import SingleImage from "../components/SingleImage";
import Loader from "../components/Loader";

export default function SingleImagePage() {
  const [image, setImage] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { date } = useParams();

  useEffect(() => {
    async function FetchImageByDate() {
      try {
        setIsLoading(true);
        const response = await fetch(
          `https://api.nasa.gov/planetary/apod?api_key=Gy09X00bJaA4roZSnA4KDnQSdPjm24Pq4c7Bqnwx&date=${date}`
        );
        const data = await response.json();
        setImage(data);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }
    FetchImageByDate();
  }, []);

  return (
    <>
      {isLoading ? (
        <div className="loader-container">
          <Loader />
        </div>
      ) : (
        <div className="container">
          <SingleImage
            url={image.url}
            title={image.title}
            date={image.date}
            explanation={image.explanation}
            mediaType={image.media_type}
          />
        </div>
      )}
    </>
  );
}
