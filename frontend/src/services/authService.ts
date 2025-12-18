import { AuthResponse, LoginRequest, RegistroRequest, Usuario } from "@/types";

const USERS_KEY = "mock_users";

function readUsers(): Array<any> {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) {
    const demo = [
      {
        id: "user-1",
        nome: "Usuário Demo",
        email: "demo@kanbanflow.com",
        senha: "Demo@123",
      },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(demo));
    return demo;
  }
  return JSON.parse(raw);
}

function writeUsers(users: Array<any>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function makeToken() {
  return `mock-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const authService = {
  async registrar(dados: RegistroRequest): Promise<AuthResponse> {
    const users = readUsers();
    const exists = users.find((u: any) => u.email === dados.email);
    if (exists) {
      throw new Error("Usuário já existe");
    }
    const usuario: Usuario = {
      id: `${Date.now()}`,
      nome: dados.nome,
      email: dados.email,
    };
    users.push({ ...usuario, senha: dados.senha });
    writeUsers(users);
    const auth: AuthResponse = {
      token: makeToken(),
      refreshToken: makeToken(),
      usuario,
    };
    this.salvarAuth(auth);
    return auth;
  },

  async login(dados: LoginRequest): Promise<AuthResponse> {
    const users = readUsers();
    const user = users.find(
      (u: any) => u.email === dados.email && u.senha === dados.senha
    );
    if (!user) {
      throw new Error("Credenciais inválidas");
    }
    const usuario: Usuario = {
      id: user.id,
      nome: user.nome,
      email: user.email,
    };
    const auth: AuthResponse = {
      token: makeToken(),
      refreshToken: makeToken(),
      usuario,
    };
    this.salvarAuth(auth);
    return auth;
  },

  salvarAuth(auth: AuthResponse): void {
    localStorage.setItem("token", auth.token);
    localStorage.setItem("refreshToken", auth.refreshToken);
    localStorage.setItem("usuario", JSON.stringify(auth.usuario));
  },

  limparAuth(): void {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("usuario");
  },

  obterUsuario(): any {
    const usuario = localStorage.getItem("usuario");
    return usuario ? JSON.parse(usuario) : null;
  },

  estaAutenticado(): boolean {
    return !!localStorage.getItem("token");
  },
};
