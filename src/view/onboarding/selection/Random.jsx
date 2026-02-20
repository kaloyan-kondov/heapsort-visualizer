import { useState } from "react";

import "./Random.scss";

/*
Page for random generation of the array.
It is shown when the user selects the random input method on the menu page.
It contains a slider to select the length of the array, a button to generate the array and a button to go back to the menu page.
After generating, it shows the created array, radio buttons to select the sort order and a button to start the visualization.

Props:
- onBack: callback function to go back to the menu page
- onGenerate: callback function to start the visualization with the created array and selected sort order
*/
const Random = ({ onBack, onGenerate }) => {
  const [length, setLength] = useState(10);
  const [sortOrder, setSortOrder] = useState("ascending");
  const [createdArray, setGeneratedArray] = useState([]);

  // generate random array based on selected length
  const handleGenerate = () => {
    const randomArray = Array.from(
      { length },
      () => Math.floor(Math.random() * 100) + 1
    );

    setGeneratedArray(randomArray);
  };

  // render page
  return (
    <div className="random">
      <div className="random__container">
        <h1 className="random__title">Zufälliges Array generieren</h1>

        <div className="random__form">
          <div className="random__form-group-input">
            <label className="random__label">
              Länge: <span className="random__value">{length}</span>
            </label>

            <input
              type="range"
              min="1"
              max="27"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="random__slider"
            />

            <div className="random__range-labels">
              <span>1</span>
              <span>27</span>
            </div>
          </div>

          <div className="random__button-group">
            <button
              className="random__button random__button--generate"
              onClick={handleGenerate}
            >
              <span className="random__button-text">🎲 Generieren</span>
            </button>

            <button
              className="random__button random__button--back"
              onClick={onBack}
            >
              <span className="random__button-text">← zurück</span>
            </button>
          </div>

          {createdArray.length > 0 && (
            <div className="random__result">
              <h2 className="random__result-title">Generiertes Array</h2>

              <div className="random__array">
                <span className="random__array-bracket">[</span>
                {createdArray.map((num, index) => (
                  <span key={index} className="random__array-item">
                    {num}
                    {index < createdArray.length - 1 && (
                      <span className="random__array-comma">, </span>
                    )}
                  </span>
                ))}
                <span className="random__array-bracket">]</span>
              </div>

              <div className="random__form-group-radio">
                <label className="random__label">Sortierung:</label>

                <div className="random__radio-group">
                  <label className="random__radio-label">
                    <input
                      type="radio"
                      name="sortOrder"
                      value="ascending"
                      checked={sortOrder === "ascending"}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="random__radio"
                    />
                    <span>Aufsteigend</span>
                  </label>

                  <label className="random__radio-label">
                    <input
                      type="radio"
                      name="sortOrder"
                      value="descending"
                      checked={sortOrder === "descending"}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="random__radio"
                    />
                    <span>Absteigend</span>
                  </label>
                </div>
              </div>

              <div className="random__start">
                <button
                  className="random__button random__button--start"
                  onClick={() => onGenerate(createdArray, sortOrder)}
                >
                  <span className="random__button-text">🚀 START</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Random;
