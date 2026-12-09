// ===== Auth.jsx: ONE component used for both the Log in page and the Sign up page =====
// DEMO ONLY: accounts are saved in the browser with plain-text passwords.
// A real app needs a backend and hashed passwords (for example bcrypt).
import { useState } from "react";

function Auth({ mode, onSuccess, goTo }) {
  const isSignup = mode === "signup"; // true on the sign up page, false on the log in page

  // One state value for each input box, plus one for the error message.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Runs when the form is submitted
  function handleSubmit(event) {
    event.preventDefault(); // stops the browser from reloading the page

    // Get the saved accounts (or an empty list the first time)
    const saved = localStorage.getItem("users");
    const users = saved ? JSON.parse(saved) : [];
    const cleanEmail = email.trim().toLowerCase();

    if (isSignup) {
      // Is there already an account with this email?
      const exists = users.some((u) => u.email === cleanEmail);
      if (exists) {
        setError("This email already has an account. Please log in.");
        return; // stop here
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      const newUser = { name: name.trim(), email: cleanEmail, password: password };
      users.push(newUser); // add to the list
      localStorage.setItem("users", JSON.stringify(users));
      onSuccess({ name: newUser.name, email: cleanEmail });
    } else {
      // Log in: look for an account where both email and password match
      const found = users.find((u) => u.email === cleanEmail && u.password === password);
      if (!found) {
        setError("Wrong email or password.");
        return;
      }
      onSuccess({ name: found.name, email: cleanEmail });
    }
  }

  return (
    <section className="page narrow">
      <h2>{isSignup ? "Create your account" : "Welcome back"}</h2>

      <form className="glass form" onSubmit={handleSubmit}>
        {/* Only show the name box on the sign up page */}
        {isSignup && (
          <label>Full name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
        )}
        <label>Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit">{isSignup ? "Sign up" : "Log in"}</button>

        <p className="muted">
          {isSignup ? "Already have an account? " : "New here? "}
          <button type="button" className="link" onClick={() => goTo(isSignup ? "login" : "signup")}>
            {isSignup ? "Log in" : "Create an account"}
          </button>
        </p>
      </form>
    </section>
  );
}

export default Auth;
