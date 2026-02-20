import { useState } from "react";

import "./Input.scss";

/*
Page for manual input of the array.
It is shown when the user selects the manual input method on the menu page.
It contains a text field to enter the array, a button to parse the input and a button to go back to the menu page.
After parsing, it shows the created array and a button to start the visualization.

Props:
- onBack: callback function to go back to the menu page
- onGenerate: callback function to start the visualization with the created array and selected sort order
*/
const Input = ({ onBack, onGenerate }) => {
  const [inputValue, setInputValue] = useState("");
  const [createdArray, setParsedArray] = useState([]);
  const [error, setError] = useState("");
  const [sortOrder, setSortOrder] = useState("ascending");

  // process input from user
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    setError("");
    setParsedArray([]);
  };

  // parse user input
  const handleParse = () => {
    try {
      // remove whitespaces and parse input
      const trimmed = inputValue.trim();

      // support different formats - '1,2,3', '[1,2,3]' or '1 2 3'
      let cleanedInput = trimmed.replace(/^\[/, "").replace(/\]$/, "").trim();

      // split by comma or space
      const numbers = cleanedInput
        .split(/[,\s]+/)
        .filter((item) => item.length > 0)
        .map((item) => {
          const num = Number(item);
          if (isNaN(num) || !Number.isInteger(num)) {
            throw new Error(`'${item}' ist keine gültige Ganzzahl.`);
          }
          return num;
        });

      // error message to user if no numbers entered
      if (numbers.length === 0) {
        setError("Bitte gib mindestens eine Zahl ein.");
        return;
      }

      // error message if more than 27 numbers entered
      if (numbers.length > 27) {
        setError("Maximale Anzahl von 27 Elementen überschritten.");
        return;
      }

      setParsedArray(numbers);
      setError("");
    } catch (err) {
      setError(err.message);
      setParsedArray([]);
    }
  };

  // processes the input when enter pressed
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleParse();
    }
  };

  // render page
  return (
    <div className="input">
      <div className="input__container">
        <h1 className="input__title">Array manuell eingeben</h1>

        <div className="input__form">
          <div className="input__form-group-input">
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="z.B. 5, 12, 8, 23, 1"
              className="input__text-field"
            />

            <p className="input__hint">
              ℹ️ Trenne Zahlen mit Komma oder Leerzeichen. Verwende Ganzzahlen.
            </p>
          </div>

          {error && (
            <div className="input__error">
              <span className="input__error-icon">⚠️</span>
              <span className="input__error-text">{error}</span>
            </div>
          )}

          <div className="input__button-group">
            <button
              className="input__button input__button--parse"
              onClick={handleParse}
              disabled={!inputValue.trim()}
            >
              <span className="input__button-text">⚙️ Array erstellen</span>
            </button>

            <button
              className="input__button input__button--back"
              onClick={onBack}
            >
              <span className="input__button-text">← zurück</span>
            </button>
          </div>

          {createdArray.length > 0 && (
            <div className="input__result">
              <h2 className="input__result-title">Eingegebenes Array</h2>

              <div className="input__array">
                <span className="input__array-bracket">[</span>
                {createdArray.map((num, index) => (
                  <span key={index} className="input__array-item">
                    {num}
                    {index < createdArray.length - 1 && (
                      <span className="input__array-comma">, </span>
                    )}
                  </span>
                ))}
                <span className="input__array-bracket">]</span>
              </div>

              <div className="input__form-group">
                <label className="input__label">Sortierung:</label>

                <div className="input__radio-group">
                  <label className="input__radio-label">
                    <input
                      type="radio"
                      name="sortOrder"
                      value="ascending"
                      checked={sortOrder === "ascending"}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="input__radio"
                    />
                    <span>Aufsteigend</span>
                  </label>

                  <label className="input__radio-label">
                    <input
                      type="radio"
                      name="sortOrder"
                      value="descending"
                      checked={sortOrder === "descending"}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="input__radio"
                    />
                    <span>Absteigend</span>
                  </label>
                </div>
              </div>

              <div className="input__info">
                <span className="input__info-text">
                  Anzahl Elemente: <strong>{createdArray.length}</strong>
                </span>
              </div>

              <div className="input__start">
                <button
                  className="input__button input__button--start"
                  onClick={() => onGenerate(createdArray, sortOrder)}
                >
                  <span className="input__button-text">🚀 START</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Input;
