import { Link } from "react-router";

export default function Image({ url, title, date, mediaType }) {
  const isVideoFile = url?.endsWith(".mp4");

  function renderMedia() {
    if (mediaType === "image") {
      return <img src={url} className="images-img" />;
    }

    if (mediaType === "video") {
      if (isVideoFile) {
        return (
          <video className="images-video" controls>
            <source src={url} type="video/mp4" />
          </video>
        );
      }

      return <iframe src={url} className="images-video" title={title} allowFullScreen />;
    }

    return <div className="images-unsupported">Unsupported media type</div>;
  }

  return (
    <div className="images-item">
      {renderMedia()}
      <div className="images-body">
        <div className="images-title">{title}</div>
        <div className="images-date">{date}</div>
        <Link to={"/images/" + date} className="images-link">
          Open
        </Link>
      </div>
    </div>
  );
}
