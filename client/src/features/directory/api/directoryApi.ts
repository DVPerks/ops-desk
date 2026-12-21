import type { User, Team } from "../../../types/directory";

async function request<T>(
  url: string,
  signal?: AbortSignal
): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function getUsers(signal?: AbortSignal): Promise<User[]> {
  return request<User[]>("/api/users", signal);
}

export function getTeams(signal?: AbortSignal): Promise<Team[]> {
  return request<Team[]>("/api/teams", signal);
}

export function getTeamMembers(
  teamId: string,
  signal?: AbortSignal
): Promise<User[]> {
  return request<User[]>(
    `/api/teams/${encodeURIComponent(teamId)}/members`,
    signal
  );
}