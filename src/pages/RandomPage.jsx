import { useLocation } from "react-router";
import Images from "../components/Images";

export default function RandomPage() {
  const location = useLocation();

  return (
    <>
      <div className="container">
        <div className="page-title">Random pictures</div>
        <Images key={location.key} />
      </div>
    </>
  );
}
