import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { login } from "../slices/authSlice";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

export default function AuthPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isLogin, setIsLogin] = useState(true); // true = login, false = register
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    try {
      if (isLogin) {
        // -------- LOGIN --------
        const res = await axios.get(
          `http://localhost:3000/users?email=${data.email}&password=${data.password}`
        );

        if (res.data.length > 0) {
          const user = res.data[0];
          const fakeToken = Math.random().toString(36).substring(2);
          dispatch(login({ user, token: fakeToken }));

          toast.success("Connexion réussie !");
        } else {
          toast.error("Email ou mot de passe incorrect !");
        }
      } else {
        // -------- REGISTER --------
        const newUser = {
          email: data.email,
          password: data.password,
          role: data.role || "visitor",
        };

        const res = await axios.post("http://localhost:3000/users", newUser);
        const fakeToken = Math.random().toString(36).substring(2);
        dispatch(login({ user: res.data, token: fakeToken }));

        toast.success("Inscription réussie !");
        setIsLogin(true);
      }
    } catch (err) {
      console.error(err);
      if (!err.response) {
        toast.error("Impossible de se connecter au serveur !");
      } else {
        toast.error("Erreur serveur !");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#9AB7D9] via-[#6FADD2] to-purple-600 px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {isLogin ? "Se connecter" : "Créer un compte"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Email"
              {...register("email", { required: "Email obligatoire" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <input
              type="password"
              placeholder="Mot de passe"
              {...register("password", { required: "Mot de passe obligatoire" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          {!isLogin && (
            <div>
              <select
                {...register("role")}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="visitor">Visiteur</option>
                <option value="startup">Startup</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="cursor-pointer w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold shadow-md hover:bg-indigo-700 transition duration-300"
          >
            {isLogin ? "Connexion" : "Inscription"}
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-gray-600">
          {isLogin ? "Pas encore de compte ?" : "Déjà inscrit ?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-indigo-600 font-semibold cursor-pointer hover:underline"
          >
            {isLogin ? "Créer un compte" : "Se connecter"}
          </span>
        </p>
      </div>
    </div>
  );
}


