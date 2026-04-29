export default function SinglePage({ url, title, date, explanation, mediaType }) {
  const isVideoFile = url?.endsWith(".mp4");

  function renderMedia() {
    if (mediaType === "image") {
      return <img src={url} className="image-img" />;
    }

    if (mediaType === "video") {
      if (isVideoFile) {
        return (
          <video className="image-video" controls>
            <source src={url} type="video/mp4" />
          </video>
        );
      }

      return <iframe src={url} className="image-video" title={title} allowFullScreen />;
    }

    return <div className="image-unsupported">Unsupported media type</div>;
  }

  return (
    <div className="image">
      {renderMedia()}
      <div className="image-body">
        <div className="image-title">{title}</div>
        <div className="image-date">{date}</div>
        <div className="image-explanation">{explanation}</div>
      </div>
    </div>
  );
}
