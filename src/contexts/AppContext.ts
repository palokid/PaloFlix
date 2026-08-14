import { createContext } from "react";
import type { useLocalStorageReturns } from "../hooks/useLocalStorage";

export const AppContext = createContext<useLocalStorageReturns>(
  {} as useLocalStorageReturns,
);
