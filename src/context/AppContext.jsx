import React, { createContext } from "react";
import { doctors } from "../assets/assets";

// 🔧 Create the context
const AppContext = createContext();

// 🔧 Provider component
const AppContextProvider = (props) => {
  const currencySymbol = "$";

  // ✅ Declare state inside the function component

  // ✅ Fetch doctors from API
  

  // ✅ Context value
  const value = {
    doctors,
    currencySymbol,
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

// 🔁 Export both the context and the provider
export { AppContext };
export default AppContextProvider;
