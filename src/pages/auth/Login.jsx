import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Store,
  Eye,
  EyeOff,
} from "lucide-react";

import { toast } from "react-hot-toast";
import useAuth from "../../hooks/useAuth";

const Login = () => {
  const { login, googleLogin } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    const form = e.target;

    const email = form.email.value.trim();
    const password = form.password.value;

    try {
      setLoading(true);

      await login(email, password);

      toast.success("Login successful!");

      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      await googleLogin();

      toast.success("Login successful!");

      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Logo */}
      <div className="flex justify-center py-6">
        <Link to="/">
          <div className="flex items-center gap-2">
            <Store className="text-green-600" size={30} />
            <h1 className="text-3xl font-bold">
              <span className="text-green-600">Fresh</span>
              <span className="text-orange-500">Cart</span>
            </h1>
          </div>
        </Link>
      </div>

      {/* Card */}
      <div className="flex justify-center px-4">

        <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">

          <h2 className="text-3xl font-bold text-center">
            Welcome Back
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Login to continue shopping
          </p>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            {/* Email */}

            <div>
              <label
                htmlFor="email"
                className="font-semibold text-sm"
              >
                Email
              </label>

              <div className="relative mt-2">

                <Mail
                  size={18}
                  className="absolute left-3 top-3 text-green-600"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="Enter your email"
                  className="w-full border rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            {/* Password */}

            <div>

              <label
                htmlFor="password"
                className="font-semibold text-sm"
              >
                Password
              </label>

              <div className="relative mt-2">

                <Lock
                  size={18}
                  className="absolute left-3 top-3 text-green-600"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  className="w-full border rounded-lg py-2.5 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-3 text-gray-500"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            {/* Forgot Password */}

            <div className="text-right">

              <button
                type="button"
                className="text-sm text-green-600 hover:underline"
              >
                Forgot Password?
              </button>

            </div>

            {/* Login */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-lg font-semibold disabled:bg-gray-400"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          {/* Divider */}

          <div className="flex items-center my-6">

            <div className="flex-1 border-t"></div>

            <span className="px-3 text-sm text-gray-400">
              OR
            </span>

            <div className="flex-1 border-t"></div>

          </div>

          {/* Google */}

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full border rounded-lg py-3 flex justify-center items-center gap-3 hover:bg-gray-100 transition"
          >
            
            Continue with Google
          </button>

          {/* Register */}

          <p className="text-center mt-8 text-gray-600">

            Don't have an account?{" "}

            <Link
              to="/auth/register"
              className="text-green-600 font-semibold hover:underline"
            >
              Create Account
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;