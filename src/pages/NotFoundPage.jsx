import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="container">
      <div className="page-title">404</div>
      <div className="text">
        Page not found. You can go to the{" "}
        <Link to="/" className="link">
          main page.
        </Link>
      </div>
    </div>
  );
}
