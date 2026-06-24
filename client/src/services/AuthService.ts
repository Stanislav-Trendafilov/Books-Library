import { api } from "./Api";

export interface User {
  email: string;
  name: string;
}

interface LoginParams {
  email: string;
  password: string;
}

interface RegistrationParams {
  name: string;
  email: string;
  password: string;
}

interface UpdateUserParams {
  id: number;
  name?: string;
  email?: string;
}

type Handler = (user?: User) => void;

class AuthService {
  private handler: Handler | undefined;

  async register(data: RegistrationParams) {
    await api.post<User>("/users", { body: data });
    await this.login({ email: data.email, password: data.password });
  }

  async login(data: LoginParams) {
    const user = await api.post<User>("/sessions", { body: data });
    localStorage.setItem("user", JSON.stringify(user));
    this.handler?.(user);
  }

  async logout() {
    await api.delete("/sessions");
    this.handler?.(undefined);
    localStorage.removeItem("user");
  }

  async updateProfile(data: UpdateUserParams) {
    const updatedUser = await api.put<User>(`/users/${data.id}`, {
      body: data,
    });

    localStorage.setItem("user", JSON.stringify(updatedUser));
    this.handler?.(updatedUser);
    return updatedUser;
  }

  getCurrentUser() {
    const data = localStorage.getItem("user");

    if (!data) {
      return undefined;
    }

    return JSON.parse(data);
  }

  setHandler(handler: Handler) {
    this.handler = handler;
  }

  removeHandler() {
    this.handler = undefined;
  }
}

export const authService = new AuthService();
