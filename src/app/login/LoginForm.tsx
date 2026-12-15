"use client";
import { useForm } from "react-hook-form";
import {
  LoginFormInput,
  LoginFormOutput,
  LoginSchema,
} from "@/lib/validations/auth";
import { zodResolver } from "@hookform/resolvers/zod";

type FormData = {
  username: string;
  email: string;
  password: string;
};

export default function App() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInput, unknown, LoginFormOutput>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onBlur",
  });
  const onSubmit = (data: unknown) => {
    console.log(data)
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>
        Email
        <input {...register("email")} />
        {errors.email && <p role="alert">{errors.email.message}</p>}
      </label>

      <label>
        Password
        <input {...register("password")} type="password"/>
        {errors.password && <p role="alert">{errors.password.message}</p>}
      </label>

      {errors.root && <p role="alert">{errors.root.message}</p>}

      <button disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Sign Up"}
      </button>
    </form>
  );
}
