import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import api from "../../services/api";

export default function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setError("");

    try {

      const res = await api.post(
        "/admin/login.php",
        form,
        {
          withCredentials: true,
        }
      );

      console.log(res.data);

      if (res.data.success) {

        localStorage.setItem(
          "giu_admin",
          JSON.stringify(res.data.data)
        );

        navigate("/admin/dashboard");

      } else {

        setError(res.data.message);

      }

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.message ||
        "Login failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#065F46] via-[#0CACEF] to-[#032B44] px-5">
      <div className="w-full max-w-md rounded-[2.5rem] bg-white p-8 shadow-2xl">

        <h1 className="text-center text-4xl font-black text-[#065F46]">
          GIU Admin
        </h1>

        <p className="mt-3 text-center text-slate-500">
          Login to dashboard
        </p>

        {error && (
          <div className="mt-5 rounded-2xl bg-red-50 p-4 text-center font-bold text-red-600">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-5 py-4">
            <Mail className="text-[#0CACEF]" />

            <input
              type="email"
              placeholder="Admin Email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              className="w-full outline-none"
            />
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-5 py-4">
            <Lock className="text-[#0CACEF]" />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              className="w-full outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] py-4 font-black text-white transition hover:scale-105 disabled:opacity-70"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>
      </div>
    </section>
  );
}