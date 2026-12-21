import { createContext } from "react";
import type { User, Team } from "../../../types/directory";

export interface DirectoryContextValue {
  users: User[];
  teams: Team[];
  isLoading: boolean;
  error: string | null;
}

export const DirectoryContext = 
  createContext<DirectoryContextValue | undefined>(undefined);