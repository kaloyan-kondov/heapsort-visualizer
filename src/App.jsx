import { useState } from "react";

import { Animation } from "./view/animation";
import { Home, Menu, Input, Random } from "./view/onboarding";

import "./App.css";

/*
Main component of the application.
It manages the different views of the onboarding process and the animation.
It uses state to keep track of the current view, the created array and the selected sort order.

Views:
- Home: homepage of the application
- Menu: menu to select the input method for the array
- Random: page for random generation of the array
- Input: page for manual input of the array
- Animation: page for visualizing the heapsort algorithm
*/
function App() {
  const [currentView, setCurrentView] = useState("home");
  const [array, setArray] = useState([]);
  const [sortOrder, setSortOrder] = useState("ascending");

  return (
    <div className="app">
      {currentView === "home" && (
        <div className="view-transition">
          <Home onStart={() => setCurrentView("setup")} />
        </div>
      )}

      {currentView === "setup" && (
        <div className="view-transition">
          <Menu
            onSelectHome={() => setCurrentView("home")}
            onSelectRandom={() => setCurrentView("random")}
            onSelectInput={() => setCurrentView("input")}
          />
        </div>
      )}

      {currentView === "random" && (
        <div className="view-transition">
          <Random
            onBack={() => setCurrentView("setup")}
            onGenerate={(array, order) => {
              setArray(array);
              setSortOrder(order);
              setCurrentView("animation");
            }}
          />
        </div>
      )}

      {currentView === "input" && (
        <div className="view-transition">
          <Input
            onBack={() => setCurrentView("setup")}
            onGenerate={(array, order) => {
              setArray(array);
              setSortOrder(order);
              setCurrentView("animation");
            }}
          />
        </div>
      )}

      {currentView === "animation" && (
        <div className="view-transition">
          <Animation
            array={array}
            sortOrder={sortOrder}
            onBack={() => setCurrentView("setup")}
          />
        </div>
      )}
    </div>
  );
}

export default App;
