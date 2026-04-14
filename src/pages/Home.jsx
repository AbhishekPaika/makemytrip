import { useEffect, useState } from "react";
import api from "../api";
import Hero from "../components/Hero";
import About from "../components/About";
import Offers from "../components/Offers";
import Contact from "../components/Contact";

function Home() {
  const [content, setContent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/content")
      .then((res) => setContent(res.data))
      .catch((err) => setError(err.response?.data?.message));
  }, []);

  const setOffers = (updatedOffers) => {
    setContent({ ...content, offers: updatedOffers });
  };

  if (error) {
    return <div>{error}</div>;
  }

  if (!content) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Hero hero={content.hero} />
      <About about={content.about} />
      <Offers offers={content.offers} setOffers={setOffers} />
      <Contact />
    </div>
  );
}

export default Home;
