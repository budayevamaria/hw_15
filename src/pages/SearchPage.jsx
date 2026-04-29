import { useSearchParams } from "react-router";
import Images from "../components/Images";

export default function SearchPage() {
  const [SearchParams] = useSearchParams();

  return (
    <>
      <div className="container">
        <div className="page-title">Search results</div>
        <Images searchQuery={SearchParams.get("searchQuery")} />
      </div>
    </>
  );
}
