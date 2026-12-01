const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAuth({ email, password, confirmPassword }, isSignup) {
  const errors = {};
  if (!email.trim()) errors.email = "Email is required";
  else if (!EMAIL_REGEX.test(email)) errors.email = "Enter a valid email";

  if (!password) errors.password = "Password is required";
  else if (password.length < 6) errors.password = "Password must be at least 6 characters";

  if (isSignup && confirmPassword !== password) errors.confirmPassword = "Passwords do not match";
  return errors;
}

export function validateRegistration({ name, email, phone, eventId, tickets }) {
  const errors = {};
  if (!name.trim()) errors.name = "Full name is required";
  else if (name.trim().length < 3) errors.name = "Name must be at least 3 characters";

  if (!email.trim()) errors.email = "Email is required";
  else if (!EMAIL_REGEX.test(email)) errors.email = "Enter a valid email";

  if (!/^\d{10}$/.test(phone)) errors.phone = "Phone must be exactly 10 digits";

  if (!eventId) errors.eventId = "Please select an event";

  const n = Number(tickets);
  if (!Number.isInteger(n) || n < 1 || n > 5) errors.tickets = "Tickets must be between 1 and 5";
  return errors;
}

export function firebaseErrorMessage(code) {
  switch (code) {
    case "auth/email-already-in-use": return "This email is already registered";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found": return "Incorrect email or password";
    case "auth/too-many-requests": return "Too many attempts. Try again later";
    case "auth/network-request-failed": return "Network error. Check your connection";
    default: return "Something went wrong. Please try again";
  }
}
