import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="backdrop-blur-lg bg-white/20 p-8 rounded-2xl shadow-2xl w-96 text-white">
        
        <h2 className="text-3xl font-bold text-center mb-6">
          🚗 Carpool Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-lg bg-white/30 placeholder-white focus:outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded-lg bg-white/30 placeholder-white focus:outline-none"
        />

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full bg-black/70 hover:bg-black text-white p-3 rounded-lg transition duration-300"
        >
          Login
        </button>

        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="underline cursor-pointer"
          >
            Sign Up
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;