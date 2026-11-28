
"use client";

import { useState } from "react";
import { useApiClient } from "@/lib/api-client";

export default function BackendTestPage() {
  const api = useApiClient();

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [resultTitle, setResultTitle] = useState("");
  const [success, setSuccess] = useState(false);

  const testEndpoint = async (endpoint: string, label: string) => {
    setLoading(true);
    setResult("");
    setResultTitle(label);
    setSuccess(false);

    try {
      const data = await api<unknown>(endpoint);

      setResult(JSON.stringify(data, null, 2));
      setSuccess(true);
    } catch (error) {
      setResult(
        error instanceof Error ? error.message : "Unknown error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl space-y-5 p-8">
      <h1 className="text-2xl font-bold">
        Ashu Backend Connection Test
      </h1>

      <p>
        Test Clerk authentication, FastAPI and Supabase integration.
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() =>
            testEndpoint(
              "/api/v1/users/me",
              "Clerk + FastAPI Test"
            )
          }
          disabled={loading}
          className="rounded-lg bg-blue-600 px-5 py-3 text-white disabled:opacity-50"
        >
          {loading ? "Testing..." : "Test Backend Connection"}
        </button>

        <button
          onClick={() =>
            testEndpoint(
              "/api/v1/integrations/digii/status",
              "Digiicampus + Supabase Status Test"
            )
          }
          disabled={loading}
          className="rounded-lg bg-indigo-600 px-5 py-3 text-white disabled:opacity-50"
        >
          {loading ? "Testing..." : "Test Digiicampus Status"}
        </button>
      </div>

      {result && (
        <div className="rounded-lg border p-4">
          <h2 className="mb-3 font-semibold">
            {resultTitle} — {success ? "Successful" : "Failed"}
          </h2>

          <pre className="overflow-auto whitespace-pre-wrap text-sm">
            {result}
          </pre>
        </div>
      )}
    </main>
  );
}
