import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Store,
  User,
  Mail,
  Phone,
  Lock,
  Camera,
  Eye,
  EyeOff,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";

const Register = () => {
  const { register, updateUserProfile } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState("customer");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleImageUpload = (e) => {
    setImage(e.target.files[0]);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const name = form.username.value;
    const email = form.email.value;
    const password = form.password.value;
    const phone = form.phoneNumber.value;
    const storeName = form.storeName?.value || "";

    try {
      // Basic registration logic
      if (register) {
        await register(email, password);
      }
      if (updateUserProfile) {
        await updateUserProfile(name, image);
      }
      navigate("/");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-10">
      {/* Header Logo */}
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

      {/* Main Form Container */}
      <div className="max-w-md mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-center">Create Account</h1>
        <p className="text-sm text-gray-500 text-center mb-6">
          Create your FreshCart account
        </p>

        <form onSubmit={handleRegister} className="flex flex-col space-y-4">
          {/* Profile Photo Upload */}
          <div className="flex items-center flex-col mb-2">
            <div className="w-24 h-24 border-2 border-dashed rounded-full relative flex justify-center items-center overflow-hidden">
              {image ? (
                <img
                  src={URL.createObjectURL(image)}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Camera className="text-green-600" size={32} />
              )}
              <input
                type="file"
                name="profileImage"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
                accept="image/*"
              />
            </div>
            <p className="mt-2 text-xs font-bold text-gray-400">
              Upload Profile Photo
            </p>
          </div>

 {/* Role Toggle */}
                    <div className="mb-8 flex justify-center">
                        <div className="relative bg-slate-100 flex items-center border border-slate-200 rounded-xl p-1 w-fit">
                            <div className={`absolute top-1 bottom-1 h-[calc(100%-8px)] w-[calc(50%-4px)] bg-white rounded-lg shadow-sm transition-all duration-300 ease-in-out ${role === 'customer' ? 'left-1' : 'left-[calc(50%+2px)]'}`} />
                            <button type="button" className={`relative z-10 flex items-center gap-2 px-6 py-2 font-bold transition-colors duration-300 `} onClick={() => setRole("customer")}> <User size={18} /> Customer </button>
                            <button type="button" className={`relative z-10 flex items-center gap-2 px-6 py-2 font-bold transition-colors duration-300 `} onClick={() => setRole("vendor")}> <Store size={18} /> Vendor </button>
                        </div>
                    </div>

          {/* Username */}
          <div>
            <label className="text-sm font-bold text-gray-700">User Name</label>
            <div className="relative flex items-center mt-1">
              <User size={20} className="absolute left-3 text-green-600" />
              <input
                type="text"
                name="username"
                placeholder="Full Name"
                className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-bold text-gray-700">Email</label>
            <div className="relative flex items-center mt-1">
              <Mail size={20} className="absolute left-3 text-green-600" />
              <input
                type="email"
                name="email"
                placeholder="email@example.com"
                className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
          </div>

          {/* Store Name (Vendor only) */}
          {role === "vendor" && (
            <div>
              <label className="text-sm font-bold text-gray-700">
                Store Name
              </label>
              <div className="relative flex items-center mt-1">
                <Store size={20} className="absolute left-3 text-green-600" />
                <input
                  type="text"
                  name="storeName"
                  placeholder="Your Shop Name"
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
            </div>
          )}

          {/* Phone Number */}
          <div>
            <label className="text-sm font-bold text-gray-700">
              Phone Number
            </label>
            <div className="relative flex items-center mt-1">
              <Phone size={20} className="absolute left-3 text-green-600" />
              <input
                type="tel"
                name="phoneNumber"
                placeholder="017XXXXXXXX"
                className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-bold text-gray-700">Password</label>
            <div className="relative flex items-center mt-1">
              <Lock size={20} className="absolute left-3 text-green-600" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                className="w-full border border-gray-300 rounded-lg pl-10 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            disabled={loading}
            type="submit"
            className={`text-white py-3 rounded-lg font-bold mt-4 shadow-md transition-all active:scale-95 disabled:bg-gray-400 `}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;