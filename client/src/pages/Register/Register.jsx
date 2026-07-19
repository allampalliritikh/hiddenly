import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { authService } from "../../services/auth.service";
import { useAuth } from "../../context/AuthContext";

import RegisterForm from "../../components/auth/RegisterForm";

const Register = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const [avatar, setAvatar] = useState(null);

  const [preview, setPreview] = useState("");

  const [interests, setInterests] = useState([]);

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    bio: "",
    city: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAvatar = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setAvatar(file);

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      return toast.error(
        "Passwords do not match."
      );
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append(
        "fullName",
        formData.fullName
      );

      data.append(
        "username",
        formData.username
      );

      data.append(
        "email",
        formData.email
      );

      data.append(
        "password",
        formData.password
      );

      data.append(
        "bio",
        formData.bio
      );

      data.append(
        "city",
        formData.city
      );

      data.append(
        "interests",
        JSON.stringify(interests)
      );

      if (avatar) {
        data.append("avatar", avatar);
      }

      const response =
        await authService.register(data);

      login(
        response.user,
        response.token
      );

      toast.success(
        "Welcome to Hiddenly!"
      );

      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

        <h1 className="mb-2 text-center text-4xl font-bold text-white">
          Join Hiddenly
        </h1>

        <p className="mb-10 text-center text-slate-400">
          Discover hidden places with locals.
        </p>

        <RegisterForm
          formData={formData}
          preview={preview}
          loading={loading}
          interests={interests}
          setInterests={setInterests}
          handleAvatar={handleAvatar}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />

      </div>
    </div>
  );
};

export default Register;