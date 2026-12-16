"use client";
import { useForm, Controller } from "react-hook-form";
import { LoginFormValues, LoginSchema } from "@/lib/validations/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Card,
  CardFooter,
  CardContent,
  CardDescription,
  CardTitle,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { InputGroup } from "@/components/ui/input-group";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import getSafeRedirect from "@/utils/getSafeRedirect";
import { toast } from "sonner";

export default function LoginForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onBlur",
  });

  const loginRequest = async (values: LoginFormValues) => {
    let response: Response;

    try {
      response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
    } catch {
      throw new Error("Network error. Please check your internet connection.");
    }

    if (!response.ok) {
      if (response.status === 401 || response.status === 400) {
        throw new Error("Invalid email or password.");
      }
      if (response.status === 429) {
        throw new Error("Too many attempts. Please try again later.");
      }
      throw new Error("Something went wrong. Please try again later.");
    }
  };
  const onSubmit = async (values: LoginFormValues) => {
    setServerError(null);

    try {
      await toast
        .promise(loginRequest(values), {
          loading: "Signing in...",
          success: "Welcome back!",
          error: (err) => err.message,
          position: "top-center",
        })
        .unwrap();

      form.reset();
      const rawFrom = searchParams.get("from");
      const safeRedirect = getSafeRedirect(rawFrom, window.location.origin);
      router.replace(safeRedirect);
      router.refresh();
    } catch (err) {
      form.resetField("password");
      setServerError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    }
  };

  return (
    <Card className="w-full sm:max-w-md md:max-w-lg lg:max-w-xl mb-64 zoom-[1.2]">
      <CardHeader>
        <CardTitle className="text-2xl">Login</CardTitle>
        <CardDescription>Enter your email and password.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="login-form" onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type={"email"}
                    aria-invalid={fieldState.invalid}
                    placeholder="name@example.com"
                    autoComplete="email"
                    disabled={form.formState.isSubmitting}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <InputGroup>
                    <Input
                      {...field}
                      id={field.name}
                      type={"password"}
                      placeholder="*******"
                      autoComplete="current-password"
                      aria-invalid={fieldState.invalid}
                      disabled={form.formState.isSubmitting}
                    />
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          {serverError && (
            <div
              role="alert"
              className="rounded-md bg-destructive/15 p-3 mt-5 text-sm text-destructive"
            >
              {serverError}
            </div>
          )}
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button
            form="login-form"
            type="submit"
            className="w-full h-11"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Logging in..." : "Log in"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
