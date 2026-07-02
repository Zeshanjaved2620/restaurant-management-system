
import { useState } from "react";
import { colors } from "./components/colors";
import { signupUser } from "./api/authApi";

interface SignUpProps {
  onClose: () => void;
  onSignin: () => void;
}

export default function Signup({
  onClose,
  onSignin,
}: SignUpProps) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await signupUser({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      alert(response.message);

      setForm({
        name: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      
      onClose();
        onSignin();
    } catch (error: any) {
      alert(
        error.response?.data?.message || "Signup Failed"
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
          Create Account
        </h2>

        <p
          style={{
            textAlign: "center",
            color: colors.muted,
            marginBottom: 30,
          }}
        >
          Create your account to continue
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
            type="text"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value,
              })
            }
          />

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

          <input
            type="password"
            placeholder="Confirm Password"
            required
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({
                ...form,
                confirmPassword: e.target.value,
              })
            }
          />

          <button
            type="submit"
            className="btn-primary"
          >
            Create Account
          </button>
        </form>

      </div>
    </div>
  );
}

