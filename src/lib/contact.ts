// Shared by the form (browser) and the API route (server), so both check the same rules.

export type ContactInput = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const limits = { name: 100, email: 200, subject: 150, message: 5000 };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > limits.name) errors.name = `Name must be under ${limits.name} characters.`;

  if (!EMAIL_RE.test(email) || email.length > limits.email) errors.email = "Please enter a valid email address.";

  if (subject.length < 3) errors.subject = "Please add a short subject.";
  else if (subject.length > limits.subject) errors.subject = `Subject must be under ${limits.subject} characters.`;

  if (message.length < 10) errors.message = "Message should be at least 10 characters.";
  else if (message.length > limits.message) errors.message = `Message must be under ${limits.message} characters.`;

  return errors;
}
