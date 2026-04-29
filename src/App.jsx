import Header from "./components/Header";
import AppRouter from "./components/AppRouter";
import Footer from "./components/Footer";
import "./assets/css/style.css";

function App() {
  return (
    <div className="app">
      <Header />
      <AppRouter />
      <Footer />
    </div>
  );
}

export default App;
