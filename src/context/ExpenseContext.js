import { createContext, useContext, useEffect, useState } from "react";
import { getCategoryColors, getDate, getId } from "../utils/helper";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getData = async () => {
      try {
        const storedExpenses = await AsyncStorage.getItem("expenses");
        if (storedExpenses !== null) {
          setExpenses(JSON.parse(storedExpenses));
        }
      } catch (error) {
        console.error("Failed to load data: ", error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  useEffect(() => {
    if (!loading) {
      const storeData = async () => {
        try {
          await AsyncStorage.setItem("expenses", JSON.stringify(expenses));
        } catch (error) {
          console.error("Failed to save data: ", error);
        }
      };
      storeData();
    }
  }, [expenses]);

  const addExpense = async (expense) => {
    const newExpense = {
      id: getId(),
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: getDate(),
      color: getCategoryColors(expense.color),
      icons: expense.icon,
    };
    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
  };
  return (
    <ExpenseContext.Provider value={{ expenses, addExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export const useExpense = () => useContext(ExpenseContext);
