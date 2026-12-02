"use server";

import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Please tell us your name."),
  email: z.email("That email doesn't look right."),
  brand: z.string().trim().max(120).optional(),
  needs: z.array(z.string()).min(1, "Pick at least one thing you need."),
  budget: z.string().optional(),
  message: z.string().trim().min(10, "A few more words, please (10 characters or more)."),
});

export type ContactState = {
  ok: boolean;
  errors?: Partial<Record<keyof z.infer<typeof schema> | "form", string>>;
};

export async function sendContact(_: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    brand: formData.get("brand") || undefined,
    needs: formData.getAll("needs"),
    budget: formData.get("budget") || undefined,
    message: formData.get("message"),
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
