"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { authService } from "@/services/authService";
import { toast } from "sonner";
import Link from "next/link";

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  senha: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      const response = await authService.login(data);
      authService.salvarAuth(response);
      toast.success("Login realizado com sucesso!");
      router.push("/projetos");
    } catch (error: any) {
      toast.error(error.response?.data?.mensagem || "Erro ao fazer login");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center animate-fade-in-up">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <span className="text-2xl font-bold text-white">K</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">KanbanFlow</h1>
          <h2 className="text-2xl font-semibold text-gray-700">
            Entrar na sua conta
          </h2>
          <p className="mt-3 text-gray-600">
            Ou{" "}
            <Link
              href="/registro"
              className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              crie uma nova conta
            </Link>
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 animate-slide-in-left">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <div
                className="animate-fade-in-up"
                style={{ animationDelay: "100ms" }}
              >
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="input w-full transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="seu@email.com"
                  disabled={isLoading}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <span>⚠️</span> {errors.email.message}
                  </p>
                )}
              </div>

              <div
                className="animate-fade-in-up"
                style={{ animationDelay: "200ms" }}
              >
                <label
                  htmlFor="senha"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Senha
                </label>
                <input
                  id="senha"
                  type="password"
                  {...register("senha")}
                  className="input w-full transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="••••••••"
                  disabled={isLoading}
                />
                {errors.senha && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <span>⚠️</span> {errors.senha.message}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="btn-glow btn-primary w-full py-3 text-lg font-medium rounded-xl transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed animate-fade-in-up"
              disabled={isLoading}
              style={{ animationDelay: "300ms" }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Entrando...
                </div>
              ) : (
                "Entrar"
              )}
            </button>
          </form>

          <div
            className="mt-6 pt-6 border-t border-gray-200 animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <div className="text-center text-sm text-gray-600">
              <p className="font-medium mb-2">Conta de demonstração:</p>
              <div className="bg-gray-50 rounded-lg p-3 font-mono text-xs">
                <p className="text-primary-600">demo@kanbanflow.com</p>
                <p className="text-gray-600">Demo@123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
