"use server";

import { AuthError } from "next-auth";

import { signIn, signOut } from "@/auth";

export type LoginState = { error?: string; email?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/admin/enquiries",
    });
    return {};
  } catch (error) {
    // signIn() throws a redirect on success, so only Auth.js errors are handled here.
    if (error instanceof AuthError) {
      return {
        // React resets the form after an action; hand the email back so it's kept.
        email: String(formData.get("email") ?? ""),
        error:
          error.type === "CredentialsSignin"
            ? "That email and password combination wasn't recognised."
            : "Sign-in is unavailable right now. Please try again.",
      };
    }
    throw error;
  }
}

export async function logout() {
  await signOut({ redirectTo: "/admin/login" });
}
