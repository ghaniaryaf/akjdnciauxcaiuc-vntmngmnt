"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, registerSchema } from "@/lib/validation";
import { login, register } from "@/api/auth";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import clsx from "clsx";
type Mode = "login" | "register";

const searchParams = new URLSearchParams(window.location.search);
const redirect = searchParams.get("redirect");

export const AuthForm = ({ mode = "login" }: { mode?: Mode }) => {
  const { setToken, setRole } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  if (mode === "login") {
    const {
      register: loginRegister,
      handleSubmit,
      formState: { errors, isSubmitting },
    } = useForm<z.infer<typeof loginSchema>>({
      resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: z.infer<typeof loginSchema>) => {
      try {
        const res = await login({
          email: data.email.trim(),
          password: data.password.trim(),
        });
        const { token, role } = res.data;
        setToken(token); // updates React state
        localStorage.setItem("token", token); // persists across reloads

        setRole(role);

        router.push(redirect || "/dashboard/user");
      } catch (err: any) {
        setError(err.response?.data?.message || "Gagal login");
      }
    };

    return (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          {...loginRegister("email")}
          placeholder="Email"
          className={clsx(
            "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
            errors.email && "border-red-500"
          )}
        />
        {errors.email?.message && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        <input
          type="password"
          {...loginRegister("password")}
          placeholder="Password"
          className={clsx(
            "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
            errors.password && "border-red-500"
          )}
        />
        {errors.password?.message && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {isSubmitting ? "Memproses..." : "Welcome Back"}
        </button>
      </form>
    );
  }

  // REGISTER MODE
  const {
    register: registerRegister,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: z.infer<typeof registerSchema>) => {
    try {
      const res = await register({
        fullName: data.fullName.trim(),
        email: data.email.trim(),
        password: data.password.trim(),
        role: data.role,
        referralCode: data.referralCode?.trim() || undefined,
        phoneNumber: data.phoneNumber?.trim() || undefined, // ✅ tambahin ini
      });
      const { token, role } = res.data;
      setToken(token); // updates React state
      localStorage.setItem("token", token); // persists across reloads

      setRole(role);

      router.push(redirect || "/dashboard/user");
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal register");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input
        {...registerRegister("fullName")}
        placeholder="Nama lengkap"
        className={clsx(
          "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
          errors.fullName && "border-red-500"
        )}
      />
      {errors.fullName?.message && (
        <p className="text-red-500 text-sm">{errors.fullName.message}</p>
      )}

      <input
        {...registerRegister("email")}
        placeholder="Email"
        className={clsx(
          "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
          errors.email && "border-red-500"
        )}
      />
      {errors.email?.message && (
        <p className="text-red-500 text-sm">{errors.email.message}</p>
      )}

      <input
        type="password"
        {...registerRegister("password")}
        placeholder="Password"
        className={clsx(
          "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
          errors.password && "border-red-500"
        )}
      />
      {errors.password?.message && (
        <p className="text-red-500 text-sm">{errors.password.message}</p>
      )}

      <select
        {...registerRegister("role")}
        className={clsx(
          "w-full px-4 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500",
          errors.role && "border-red-500"
        )}
      >
        <option value="CUSTOMER">Customer</option>
      </select>
      {errors.role?.message && (
        <p className="text-red-500 text-sm">{errors.role.message}</p>
      )}

      <input
        {...registerRegister("phoneNumber")}
        placeholder="Nomor HP (opsional)"
        className={clsx(
          "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
          errors.phoneNumber && "border-red-500"
        )}
      />
      {errors.phoneNumber?.message && (
        <p className="text-red-500 text-sm">{errors.phoneNumber.message}</p>
      )}

      <input
        {...registerRegister("referralCode")}
        placeholder="Kode referral (opsional)"
        className={clsx(
          "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
          errors.referralCode && "border-red-500"
        )}
      />
      {errors.referralCode?.message && (
        <p className="text-red-500 text-sm">{errors.referralCode.message}</p>
      )}

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50"
      >
        {isSubmitting ? "Memproses..." : "Welcome"}
      </button>
    </form>
  );
};
