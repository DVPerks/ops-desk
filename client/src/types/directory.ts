export interface User {
  id: string;
  displayName: string;
  email: string;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  memberCount: number;
}