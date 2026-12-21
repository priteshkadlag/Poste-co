"use server";

import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Please tell us your name."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Please add a phone number we can call or WhatsApp."),
  email: z.email("That email doesn't look right."),
  needs: z.array(z.string()).min(1, "Pick at least one thing you need."),
  message: z.string().trim().max(2000).optional(),
});

export type ContactState = {
  ok: boolean;
  errors?: Partial<Record<keyof z.infer<typeof schema> | "form", string>>;
};

export async function sendContact(_: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    needs: formData.getAll("needs"),
    message: formData.get("message") || undefined,
  });

  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["errors"]>;
      errors[key] ??= issue.message;
    }
    return { ok: false, errors };
  }

  const endpoint = process.env.FORM_ENDPOINT;
  if (!endpoint) {
    // No endpoint configured yet: log in dev so the flow can be tested end to end.
    console.info("[contact] FORM_ENDPOINT not set. Submission:", parsed.data);
    return { ok: true };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...parsed.data, needs: parsed.data.needs.join(", ") }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { ok: true };
  } catch {
    return { ok: false, errors: { form: "Something went wrong sending your letter. Please email us instead." } };
  }
}
