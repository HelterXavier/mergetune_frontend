export interface AuthProviderProps {
  children: React.ReactNode;
}

export interface AuthContextType {
  authenticated: boolean;
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export interface User {
  id: number;
  email: string;
  first_name?: string;
  last_name?: string;
  username: string;
  is_active: boolean;
}
