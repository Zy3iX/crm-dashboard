import { test, describe, expect } from "vitest";
import getSafeRedirect from "./getSafeRedirect";

describe("getSafeRedirect testing for different routes", () => {
  test("for basic /dashboard redirects", () => {
    expect(getSafeRedirect("/dashboard/clients", "https://crm.kz/")).toBe(
      "/dashboard/clients",
    );
    expect(
      getSafeRedirect("/dashboard/clients?page=2", "https://crm.kz/"),
    ).toBe("/dashboard/clients?page=2");
    expect(
      getSafeRedirect("/dashboard/clients?page=2", "https://localhost:3000/"),
    ).toBe("/dashboard/clients?page=2");
  });

  test("for external urls", () => {
    expect(
      getSafeRedirect(
        "https://crm.kz.evil.com/dashboard",
        "https://localhost:3000/",
      ),
    ).toBe("/dashboard");
    expect(
      getSafeRedirect("https://crm.kz.evil.com/api/auth", "https://crm.kz"),
    ).toBe("/dashboard");
    expect(getSafeRedirect("/\\evil.com", "https://crm.kz")).toBe("/dashboard");
  });

  test("for edge cases", () => {
    expect(getSafeRedirect("javascript:alert(1)", "https://crm.kz")).toBe(
      "/dashboard",
    );
    expect(getSafeRedirect("", "https://crm.kz")).toBe("/dashboard");
  });

  test("for encoded redirects", () => {
    expect(getSafeRedirect("%20google.kz", "https://localhost:3000/")).toBe(
      "/dashboard",
    );
    expect(getSafeRedirect("%evil.kz", "https://localhost:3000/")).toBe(
      "/dashboard",
    );
    expect(getSafeRedirect("%252F%252Fevil.com", "https://crm.kz/")).toBe(
      "/dashboard",
    );
    expect(
      getSafeRedirect("redirect?url=https://evil.com", "https://crm.kz/"),
    ).toBe("/dashboard");
    expect(
      getSafeRedirect(
        "?q=%3Cscript%3Efetch(%27https%3A%2F%2Fevil.com%3Fc%3D%27%2Bdocument.cookie)%3C%2Fscript%3E",
        "https://localhost:3000/",
      ),
    ).toBe("/dashboard");
    expect(getSafeRedirect("%evil.kz", "https://localhost:3000/")).toBe(
      "/dashboard",
    );
  });

  test("for tabs with leading slash ", () => {
    expect(getSafeRedirect("/\t/evil.com", "https://localhost:3000/")).toBe(
      "/dashboard",
    );
  });

  test("for CRLF injection with leading slash", () => {
    expect(getSafeRedirect("/\r\n/evil.com", "https://localhost:3000/")).toBe(
      "/dashboard",
    );
  });

  test("for null redirect", () => {
    expect(getSafeRedirect(null, "https://localhost:3000/")).toBe("/dashboard");
  });

  test("for blocked paths", () => {
    expect(getSafeRedirect("/login", "https://localhost:3000/")).toBe(
      "/dashboard",
    );
    expect(getSafeRedirect("/login-history", "https://localhost:3000/")).toBe(
      "/login-history",
    );
    expect(getSafeRedirect("/login-logs", "https://localhost:3000/")).toBe(
      "/login-logs",
    );
    expect(getSafeRedirect("/login/reset", "https://localhost:3000/")).toBe(
      "/dashboard",
    );
    expect(getSafeRedirect("/api/auth/logout", "https://crm.kz")).toBe(
      "/dashboard",
    );
  });
  test("for protocol-relative and external urls", () => {
    expect(getSafeRedirect("//evil.com", "https://crm.kz/")).toBe("/dashboard");
    expect(getSafeRedirect("///evil.com", "https://crm.kz/")).toBe(
      "/dashboard",
    );
    expect(getSafeRedirect("https://evil.com", "https://crm.kz/")).toBe(
      "/dashboard",
    );
    expect(getSafeRedirect("https://evil.com", "https://crm.kz/")).toBe(
      "/dashboard",
    );
    expect(getSafeRedirect("http://evil.com", "https://crm.kz/")).toBe(
      "/dashboard",
    );
    expect(
      getSafeRedirect(
        "https://crm.kz.evil.com/dashboard",
        "https://localhost:3000/",
      ),
    ).toBe("/dashboard");
    expect(
      getSafeRedirect("https://crm.kz.evil.com/api/auth", "https://crm.kz"),
    ).toBe("/dashboard");
  });
});
