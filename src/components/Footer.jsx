import { Link } from "react-router";
import { useTheme } from "../providers/ThemeProvider";

export default function Footer() {
  const { isLight } = useTheme();

  return (
    <div className={`footer ${isLight && "light"}`}>
      <div className="footer-text">
        Images and information provided by{" "}
        <Link to="https://apod.nasa.gov/apod/" className="link">
          NASA Astronomy Picture of the Day
        </Link>
        .
      </div>
    </div>
  );
}
