import Images from "../components/Images";

export default function ImagesPage() {
  return (
    <>
      <div className="container">
        <div className="page-title">Pictures from the last 20 days</div>
        <Images />
      </div>
    </>
  );
}
