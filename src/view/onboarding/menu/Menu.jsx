import "./Menu.scss";

/*
Menu of the onboarding process.
It is shown after the user clicks on the start button on the home page.
It contains two buttons to select the input method for the array and a button to go back to the home page.
Input methods:
- Random: the array is randomly generated (max. 27 elements)
- Manual: the user can enter the array manually (max. 27 elements)

Props:
- onSelectRandom: callback function to select the random input method
- onSelectInput: callback function to select the manual input method
- onSelectHome: callback function to go back to the home page
*/
const Menu = ({ onSelectRandom, onSelectInput, onSelectHome }) => {
  return (
    <div className="menu">
      <div className="menu__container">
        <h1 className="menu__title">Wahl der Eingabemethode</h1>
        <div className="menu__menu">
          <button
            className="menu__menu-button"
            onClick={() => onSelectRandom()}
          >
            <span className="menu__menu-icon">🎲</span>
            <span className="menu__menu-text">Zufall</span>
            <span className="menu__menu-description">
              Array zufällig generieren lassen (max. 27 Elemente)
            </span>
          </button>
          <button className="menu__menu-button" onClick={() => onSelectInput()}>
            <span className="menu__menu-icon">✏️</span>
            <span className="menu__menu-text">Manuell</span>
            <span className="menu__menu-description">
              Array selbst eingeben (max. 27 Elemente)
            </span>
          </button>
        </div>
        <div className="homeButtonContainer" onClick={() => onSelectHome()}>
          <button className="home__button">
            <p1>← zurück zur Startseite</p1>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
