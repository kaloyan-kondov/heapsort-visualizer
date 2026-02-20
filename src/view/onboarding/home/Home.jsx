import "./Home.scss";

/*
Homepage of the application.
It is shown when the user opens the app for the first time.
It contains a title, a subtitle and a button to start the onboarding.

Props:
- onStart: callback function to start the onboarding process
*/
const Home = ({ onStart }) => {
  return (
    <div className="home">
      <div className="home__container">
        <h1 className="home__title">heapsort-visualizer</h1>
        <p className="home__subtitle">
          Heapsort: Schritt für Schritt anschaulich.
        </p>
        <button className="home__button" onClick={onStart}>
          {/* avoid linter error: https://stackoverflow.com/questions/2428572/how-can-i-escape-a-single-quote */}
          Los geht&apos;s! →
        </button>
      </div>
    </div>
  );
};

export default Home;
