
import { useState } from "react";
import { colors } from "./components/colors";
import { loginUser } from "./api/authApi";

interface SignInProps {
  onClose: () => void;
  onSignup: () => void;
  onLogin: (user: { name: string; email: string }) => void;
}

export default function Signin({
  onClose,
  onSignup,
  onLogin,
}: SignInProps) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await loginUser({
        email: form.email,
        password: form.password,
      });

      alert("Sign In Successful!");

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      onLogin(response.user);

      setForm({
        email: "",
        password: "",
      });

      onClose();
    } catch (error: any) {
      alert(
        error.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div className="signin-overlay">
      <div className="signin-box">

        <button
          className="signin-close"
          onClick={onClose}
        >
          ✕
        </button>

        <h2
          style={{
            color: colors.gold,
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          Welcome Back
        </h2>

        <p
          style={{
            textAlign: "center",
            color: colors.muted,
            marginBottom: 30,
          }}
        >
          Sign in to continue
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <input
            type="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <button
            type="submit"
            className="btn-primary"
          >
            Sign In
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            color: colors.muted,
            marginTop: 20,
            fontSize: 14,
          }}
        >
          Don't have an account?
          <span
            style={{
              color: colors.gold,
              cursor: "pointer",
              marginLeft: 6,
            }}
            onClick={onSignup}
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
}

