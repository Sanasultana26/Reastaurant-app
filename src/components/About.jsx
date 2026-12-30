import Header from "./Header";
import Footer from "./Footer";

const About = () => {
  return (
    <div className="app">
      <Header />

      <main className="about-page">
        <section className="about-hero">
          <div className="about-hero-copy">
            <p className="about-eyebrow">About Royal Bites</p>
            <h1>Good food, delivered with care.</h1>
            <p>
              Royal Bites brings delicious local meals straight to your door.
              We make every order simple, fresh and full of flavour.
            </p>
          </div>

          <div className="about-hero-art" aria-hidden="true">
            <div className="about-bowl">
              <span>Royal Bites</span>
            </div>
          </div>
        </section>

        <section className="about-section" aria-labelledby="our-story">
          <div>
            <p className="about-eyebrow">Our story</p>
            <h2 id="our-story">Made for food lovers</h2>
          </div>
          <p className="about-story">
            We started with one simple idea: finding a great meal should feel
            easy. Today, Royal Bites connects hungry customers with their
            favourite restaurants across the city.
          </p>
        </section>

        <section className="about-values" aria-label="Why choose Royal Bites">
          <article>
            <span className="value-number">01</span>
            <h3>Fresh choices</h3>
            <p>Explore a wide range of tasty meals made by local restaurants.</p>
          </article>
          <article>
            <span className="value-number">02</span>
            <h3>Fast delivery</h3>
            <p>Your favourites arrive quickly and stay warm on the way.</p>
          </article>
          <article>
            <span className="value-number">03</span>
            <h3>Easy ordering</h3>
            <p>A simple experience from the first search to the final bite.</p>
          </article>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;