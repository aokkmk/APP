import React, { createContext, useState } from "react";

export const DriftLogContext = createContext<any>(null);

export const DriftLogProvider = ({ children }: any) => {

  const [city, setCity] = useState("Shanghai");

  return (
    <DriftLogContext.Provider
      value={{
        city,
        setCity
      }}
    >
      {children}
    </DriftLogContext.Provider>
  );
};