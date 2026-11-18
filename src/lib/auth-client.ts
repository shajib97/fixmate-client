"use client";

import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_FIXMATE_AUTH_URL || "http://localhost:4000",
  fetchOptions: { credentials: "include" },
  plugins: [
    jwtClient(),
    inferAdditionalFields({
      user: {
        role: { type: "string" },
        phone: { type: "string", required: false },
        area: { type: "string", required: false },
        bio: { type: "string", required: false },
      },
    }),
  ],
});

