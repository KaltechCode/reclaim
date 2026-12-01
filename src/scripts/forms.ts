interface FieldRule {
  name: string;
  message: (value: string) => string | null;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function required(label: string): (value: string) => string | null {
  return (value) => (value.trim().length === 0 ? `Enter your ${label}.` : null);
}

function emailRule(value: string): string | null {
  if (value.trim().length === 0) return "Enter your email.";
  if (!emailPattern.test(value.trim())) return "Enter a valid email address.";
  return null;
}

const contactRules: readonly FieldRule[] = [
  { name: "name", message: required("name") },
  { name: "email", message: emailRule },
  {
    name: "message",
    message: (value) =>
      value.trim().length < 10 ? "Add a few more words so we know what you need." : null,
  },
];

const consultationRules: readonly FieldRule[] = [
  { name: "name", message: required("name") },
  { name: "email", message: emailRule },
  {
    name: "phone",
    message: (value) => {
      const digits = value.replace(/\D/g, "");
      if (digits.length === 0) return null;
      return digits.length < 7 ? "Enter a phone number we can use, or leave it blank." : null;
    },
  },
  { name: "timing", message: required("preferred time") },
];

const signInRules: readonly FieldRule[] = [
  { name: "email", message: emailRule },
  {
    name: "password",
    message: (value) =>
      value.length < 8 ? "Use at least 8 characters." : null,
  },
];

function rulesFor(kind: string): readonly FieldRule[] {
  if (kind === "consultation") return consultationRules;
  if (kind === "sign-in") return signInRules;
  return contactRules;
}

function showFieldError(form: HTMLFormElement, name: string, message: string | null): void {
  const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
    `[name="${name}"]`,
  );
  const error = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
  if (!field || !error) return;
  if (message) {
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", error.id);
    error.textContent = message;
    error.hidden = false;
  } else {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
    error.textContent = "";
    error.hidden = true;
  }
}

export function bindForms(): void {
  document.querySelectorAll<HTMLFormElement>("[data-request-form]").forEach((form) => {
    if (form.dataset.bound === "true") return;
    form.dataset.bound = "true";

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const kind = form.dataset.kind ?? "contact";
      const rules = rulesFor(kind);
      let firstInvalid: HTMLElement | null = null;

      for (const rule of rules) {
        const field = form.elements.namedItem(rule.name);
        const value = field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement
          ? field.value
          : "";
        const message = rule.message(value);
        showFieldError(form, rule.name, message);
        if (message && !firstInvalid) {
          firstInvalid =
            field instanceof HTMLElement ? field : form.querySelector<HTMLElement>(`[name="${rule.name}"]`);
        }
      }

      const status = form.querySelector<HTMLElement>("[data-form-status]");
      if (!status) return;

      if (firstInvalid) {
        status.hidden = true;
        firstInvalid.focus();
        return;
      }

      const nameField = form.elements.namedItem("name");
      const name =
        nameField instanceof HTMLInputElement && nameField.value.trim().length > 0
          ? nameField.value.trim()
          : "there";

      status.textContent =
        kind === "sign-in"
          ? "Those details are valid. Sign-in needs an authentication service, and none is connected in this build, so no session was opened."
          : `Thanks, ${name}. This note stays in your browser. A clinic inbox is not connected in this build, so nothing was sent.`;
      status.hidden = false;
      if (kind !== "sign-in") form.reset();
    });
  });
}
