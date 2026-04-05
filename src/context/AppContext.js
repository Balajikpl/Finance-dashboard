import { createContext, useState, useEffect } from "react";
import { transactionsData } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem("transactions");
    return savedData ? JSON.parse(savedData) : transactionsData;
    });
  const [role, setRole] = useState("viewer"); // viewer | admin
  const [search, setSearch] = useState("");


    useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
    }, [transactions]);

  return (
    <AppContext.Provider
      value={{
        transactions,
        setTransactions,
        role,
        setRole,
        search,
        setSearch
      }}
    >
      {children}
    </AppContext.Provider>
  );
};