import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import Divider from "@mui/material/Divider";
import Buttons from "../../utils/Buttons";
import InputField from "../InputField/InputField";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useMyContext } from "../../store/ContextApi";

const Signup = () => {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [role, setRole] = useState();
  const [loading, setLoading] = useState(false);

  const { token } = useMyContext();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    setRole("ROLE_USER");
  }, []);

  const onSubmitHandler = async (data) => {
    try {
      setLoading(true);
      await api.post("/auth/public/signup", {
        ...data,
        role: [role],
      });

      toast.success("Registration Successful");
      reset();
      navigate("/login");
    } catch (error) {
      if (error?.response?.data?.message?.includes("Username")) {
        setError("username", { message: "Username already taken" });
      } else if (error?.response?.data?.message?.includes("Email")) {
        setError("email", { message: "Email already in use" });
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) navigate("/");
  }, [navigate, token]);

  return (
    <div className="relative min-h-[calc(100vh-74px)] flex items-center justify-center overflow-hidden
      bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]">

      {/* Floating glow blobs */}
      <div className="absolute -top-28 -left-28 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-32 -right-32 w-[420px] h-[420px] bg-purple-600/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 left-1/2 w-80 h-80 bg-orange-400/20 rounded-full blur-3xl animate-pulse" />

      {/* Signup Card */}
      <form
        onSubmit={handleSubmit(onSubmitHandler)}
        className="relative z-10 sm:w-[450px] w-[360px]
          bg-white/15 backdrop-blur-xl
          border border-white/30
          rounded-2xl
          shadow-[0_25px_60px_rgba(0,0,0,0.35)]
          py-10 sm:px-10 px-6
          animate-[fadeIn_0.6s_ease]"
      >
        <h1 className="text-3xl font-bold text-center text-white">
          Create Account 🚀
        </h1>
        <p className="text-center text-white/80 mt-2">
          Start your journey with us
        </p>

        {/* Social Login */}
        <div className="flex gap-3 py-6">
          <a
            href={`${apiUrl}/oauth2/authorization/google`}
            className="flex-1 flex items-center justify-center gap-2
              bg-white/80 hover:bg-white
              rounded-lg py-2 transition-all duration-300
              hover:-translate-y-1 hover:shadow-lg"
          >
            <FcGoogle className="text-2xl" />
            <span className="font-semibold text-sm">Google</span>
          </a>

          <a
            href={`${apiUrl}/oauth2/authorization/github`}
            className="flex-1 flex items-center justify-center gap-2
              bg-white/80 hover:bg-white
              rounded-lg py-2 transition-all duration-300
              hover:-translate-y-1 hover:shadow-lg"
          >
            <FaGithub className="text-2xl" />
            <span className="font-semibold text-sm">GitHub</span>
          </a>
        </div>

        <Divider className="!text-white/80">OR</Divider>

        {/* Inputs */}
        <div className="flex flex-col gap-5 mt-6">
          <InputField
            label="Username"
            id="username"
            type="text"
            required
            message="Username is required"
            register={register}
            errors={errors}
          />

          <InputField
            label="Email"
            id="email"
            type="email"
            required
            message="Email is required"
            register={register}
            errors={errors}
          />

          <InputField
            label="Password"
            id="password"
            type="password"
            required
            message="Password is required"
            min={6}
            register={register}
            errors={errors}
          />
        </div>

        {/* Button */}
        <Buttons
          disabled={loading}
          className="w-full mt-8 py-2 rounded-lg
            bg-rose-600 hover:bg-rose-700
            text-white font-semibold
            transition-all duration-300
            hover:shadow-xl hover:-translate-y-0.5"
          type="text"
        >
          {loading ? "Creating account..." : "Register"}
        </Buttons>

        <p className="text-center text-sm text-white mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold underline hover:text-rose-300"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
