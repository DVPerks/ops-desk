import { useEffect, useState, type ReactNode } from "react";
import { DirectoryContext } from "./DirectoryContext";
import { getUsers, getTeams } from "../api/directoryApi";
import type { User, Team } from "../../../types/directory";

interface DirectoryProviderProps {
  children: ReactNode;
}

export function DirectoryProvider({
  children,
}: DirectoryProviderProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDirectory() {
      try {
        const [usersData, teamsData] = await Promise.all([
          getUsers(controller.signal),
          getTeams(controller.signal),
        ]);

        if (controller.signal.aborted) return;

        setUsers(usersData);
        setTeams(teamsData);
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load directory."
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadDirectory();

    return () => controller.abort();
  }, []);

  return (
    <DirectoryContext.Provider
      value={{ users, teams, isLoading, error }}
    >
      {children}
    </DirectoryContext.Provider>
  );
}