import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { jwtDecode } from "jwt-decode";
import InputField from "../InputField/InputField";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import Divider from "@mui/material/Divider";
import Buttons from "../../utils/Buttons";
import toast from "react-hot-toast";
import { useMyContext } from "../../store/ContextApi";

const apiUrl = process.env.REACT_APP_API_URL;

const Login = () => {
  const [step, setStep] = useState(1);
  const [jwtToken, setJwtToken] = useState("");
  const [loading, setLoading] = useState(false);

  const { setToken, token } = useMyContext();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      password: "",
      code: "",
    },
    mode: "onTouched",
  });

  const handleSuccessfulLogin = (token, decodedToken) => {
    const user = {
      username: decodedToken.sub,
      roles: decodedToken.roles ? decodedToken.roles.split(",") : [],
    };

    localStorage.setItem("JWT_TOKEN", token);
    localStorage.setItem("USER", JSON.stringify(user));
    setToken(token);
    navigate("/notes");
  };

  const onLoginHandler = async (data) => {
    try {
      setLoading(true);
      const response = await api.post("/auth/public/signin", data);

      if (response.status === 200 && response.data.jwtToken) {
        toast.success("Login Successful");
        reset();

        setJwtToken(response.data.jwtToken);
        const decodedToken = jwtDecode(response.data.jwtToken);

        if (decodedToken.is2faEnabled) {
          setStep(2);
        } else {
          handleSuccessfulLogin(response.data.jwtToken, decodedToken);
        }
      } else {
        toast.error("Login failed");
      }
    } catch (error) {
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const onVerify2FaHandler = async (data) => {
    try {
      setLoading(true);
      const formData = new URLSearchParams();
      formData.append("code", data.code);
      formData.append("jwtToken", jwtToken);

      await api.post("/auth/public/verify-2fa-login", formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      const decodedToken = jwtDecode(jwtToken);
      handleSuccessfulLogin(jwtToken, decodedToken);
    } catch (error) {
      toast.error("Invalid 2FA code");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) navigate("/");
  }, [token, navigate]);

  return (
 <div className="relative min-h-[calc(100vh-74px)] flex items-center justify-center overflow-hidden
bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]">
      {step === 1 ? (
        <form
          onSubmit={handleSubmit(onLoginHandler)}
          className="sm:w-[450px] w-[360px] 
            rounded-2xl 
            bg-white/20 backdrop-blur-xl 
            border border-white/30
            shadow-2xl 
            py-10 sm:px-10 px-6
            animate-[fadeIn_0.6s_ease]"
        >
          <h1 className="text-3xl font-bold text-center text-white">
            Welcome Back 👋
          </h1>
          <p className="text-center text-white/80 mt-2">
            Login to continue
          </p>

          <div className="flex gap-3 py-6">
            <Link
              to={`${apiUrl}/oauth2/authorization/google`}
              className="flex-1 flex items-center justify-center gap-2
                bg-white/80 hover:bg-white
                rounded-lg py-2 transition shadow"
            >
              <FcGoogle className="text-2xl" />
              <span className="font-semibold text-sm">Google</span>
            </Link>

            <Link
              to={`${apiUrl}/oauth2/authorization/github`}
              className="flex-1 flex items-center justify-center gap-2
                bg-white/80 hover:bg-white
                rounded-lg py-2 transition shadow"
            >
              <FaGithub className="text-2xl" />
              <span className="font-semibold text-sm">GitHub</span>
            </Link>
          </div>

          <Divider className="!text-white/80">OR</Divider>

          <div className="flex flex-col gap-4 mt-6">
            <InputField
              label="Username"
              required
              id="username"
              type="text"
              placeholder="Enter username"
              register={register}
              errors={errors}
            />

            <InputField
              label="Password"
              required
              id="password"
              type="password"
              placeholder="Enter password"
              register={register}
              errors={errors}
            />
          </div>

          <Buttons
            disabled={loading}
            className="w-full mt-6 py-2 rounded-lg 
              bg-rose-600 hover:bg-rose-700
              text-white font-semibold transition"
            type="text"
          >
            {loading ? "Logging in..." : "Login"}
          </Buttons>

          <div className="flex justify-between mt-4 text-sm text-white">
            <Link to="/forgot-password" className="hover:underline">
              Forgot password?
            </Link>
            <Link to="/signup" className="hover:underline font-semibold">
              Sign Up
            </Link>
          </div>
        </form>
      ) : (
        <form
          onSubmit={handleSubmit(onVerify2FaHandler)}
          className="sm:w-[450px] w-[360px] 
            rounded-2xl 
            bg-white/20 backdrop-blur-xl 
            border border-white/30
            shadow-2xl 
            py-10 sm:px-10 px-6
            animate-[fadeIn_0.6s_ease]"
        >
          <h1 className="text-3xl font-bold text-center text-white">
            Verify 2FA 🔐
          </h1>
          <p className="text-center text-white/80 mt-2">
            Enter your authentication code
          </p>

          <Divider className="!text-white/80 my-4" />

          <InputField
            label="2FA Code"
            required
            id="code"
            type="text"
            placeholder="123456"
            register={register}
            errors={errors}
          />

          <Buttons
            disabled={loading}
            className="w-full mt-6 py-2 rounded-lg 
              bg-rose-600 hover:bg-rose-700
              text-white font-semibold transition"
            type="text"
          >
            {loading ? "Verifying..." : "Verify"}
          </Buttons>
        </form>
      )}
    </div>
  );
};

export default Login;
