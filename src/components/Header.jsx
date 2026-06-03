import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { GoSearch } from "react-icons/go";
import { LuSun, LuMoon } from "react-icons/lu";
import { useTheme } from "../providers/ThemeProvider";
import nasaLogo from "../assets/img/NASA_logo.svg";

export default function Header() {
  const navigate = useNavigate();

  const { isLight, toggleTheme } = useTheme();
  const [searchInput, setSearchInput] = useState("");

  function handleSubmitSearchForm(event) {
    event.preventDefault();

    if (searchInput) {
      navigate(`/search?searchQuery=${searchInput}`);
      setSearchInput("");
    }
  }

  return (
    <header className={`header ${isLight && "light"}`}>
      <nav className="nav">
        <div className="nav-part">
          <img src={nasaLogo} alt="logo" className="logo" />
          <h1 className="logo-title">Astronomy Picture of the Day</h1>
        </div>
        <div className="nav-part">
          {
            <form className="nav-form" onSubmit={handleSubmitSearchForm}>
              <input
                type="text"
                className="nav-input"
                placeholder="yyyy-mm-dd"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
              />
              <button type="submit" className="nav-btn">
                <GoSearch />
              </button>
            </form>
          }

          <button className="nav-btn" onClick={toggleTheme}>
            {isLight ? <LuMoon /> : <LuSun />}
          </button>
        </div>
        <div className="nav-part">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/images" className="nav-link">
            Last 20 days
          </Link>
          <Link to="/random" state={Date.now()} className="nav-link">
            Random
          </Link>
        </div>
      </nav>
    </header>
  );
}
