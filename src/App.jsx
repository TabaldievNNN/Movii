import { useEffect } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import UpcomingMovies from "./components/UpcomingMovies/UpcomingMovies";
import AOS from "aos";
import "aos/dist/aos.css";
import "./i18n";
import { Routes, Route } from "react-router";
import MovieInfo from "./pages/MovieInfo";

const App = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/detail/:id" element={<MovieInfo />} />
      </Routes>
    </div>
  );
};

export default App;

const HomePage = () => {
  return (
    <div>
      <Hero />
      <UpcomingMovies />
    </div>
  );
};
