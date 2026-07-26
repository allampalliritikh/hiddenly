import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  FiArrowLeft,
  FiCamera,
  FiGlobe,
  FiInstagram,
  FiMapPin,
  FiPlus,
  FiSave,
  FiX,
  FiUser,
} from "react-icons/fi";

import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import { userService } from "../../services/user.service";
import { uploadService } from "../../services/upload.service";

const MAX_BIO = 250;

export default function EditProfile() {

  const navigate = useNavigate();

  const {
  user,
  updateUser,
} = useAuth();

  const fileInputRef = useRef(null);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  const [interestInput, setInterestInput] =
    useState("");

  const [form, setForm] =
    useState({
      fullName: "",
      username: "",
      bio: "",
      city: "",
      website: "",
      instagram: "",
      avatar: "",
      interests: [],
    });

    useEffect(() => {
  console.log("FORM:", form);
}, [form]);

  useEffect(() => {
  if (!user) {
    navigate("/login");
    return;
  }

  loadProfile();
}, [user, navigate]);

  const loadProfile = async () => {
  console.log("===== loadProfile =====");
  console.log("User from AuthContext:", user);

  try {
    console.log("Username:", user?.username);

    const res = await userService.getProfile(user.username);

    console.log("API Response:", res);

    const profile = res.data.user;

    console.log("Profile:", profile);

    // keep the rest of your code unchanged

      setForm({
        fullName:
          profile.fullName || "",

        username:
          profile.username || "",

        bio:
          profile.bio || "",

        city:
          profile.city || "",

        website:
          profile.website || "",

        instagram:
          profile.instagram || "",

        avatar:
          profile.avatar || "",

        interests:
          profile.interests || [],
      });

      console.log("setForm executed");

    } catch (err) {
  console.log("ERROR:", err);
  console.log("Response:", err.response);

  toast.error(
    err.response?.data?.message ||
    "Unable to load profile."
  );
}finally {

      setLoading(false);

    }
  };

    const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return toast.error(
        "Please select a valid image."
      );
    }

    try {
      setUploading(true);

      const preview = URL.createObjectURL(file);

      setForm((prev) => ({
        ...prev,
        avatar: preview,
      }));

      const res = await uploadService.uploadImage(file);

      URL.revokeObjectURL(preview);

      setForm((prev) => ({
        ...prev,
        avatar: res.data.url,
      }));

      toast.success(
        "Profile picture uploaded!"
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Upload failed."
      );
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const addInterest = () => {
    const value =
      interestInput.trim();

    if (!value) return;

    if (
      form.interests.includes(value)
    ) {
      toast.error(
        "Interest already exists."
      );
      return;
    }

    setForm((prev) => ({
      ...prev,
      interests: [
        ...prev.interests,
        value,
      ],
    }));

    setInterestInput("");
  };

  const removeInterest = (
    interest
  ) => {
    setForm((prev) => ({
      ...prev,
      interests:
        prev.interests.filter(
          (i) => i !== interest
        ),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!form.fullName.trim()) {
      return toast.error(
        "Full name is required."
      );
    }

    if (!form.username.trim()) {
      return toast.error(
        "Username is required."
      );
    }

    try {
      setSaving(true);

      const res =
        await userService.updateProfile(
          form
        );

      const updatedUser =
        res.data;

      updateUser(updatedUser);

      toast.success(
        "Profile updated successfully!"
      );

      navigate(
        `/profile/${updatedUser.username}`
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
    </div>
  );
}
    return (
    <div className="min-h-screen bg-slate-50 pb-16">

      <section className="mx-auto max-w-5xl px-6 py-12">

        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl shadow-slate-200/60">

          {/* Cover */}

          <div className="relative h-72 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600" />

            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600')] bg-cover bg-center opacity-20" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            <button
              onClick={() => navigate(-1)}
              className="absolute left-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-xl transition hover:bg-black/60"
            >
              <FiArrowLeft size={18} />
            </button>

          </div>

          <div className="relative px-8 pb-10">

            {/* Header */}

            <div className="-mt-20 flex flex-col items-center gap-8 lg:flex-row lg:items-end">

              {/* Avatar */}

              <div className="flex flex-col items-center">

                <div
                  onClick={handleAvatarClick}
                  className="group relative cursor-pointer"
                >

                  {form.avatar ? (
                    <img
                      src={form.avatar}
                      alt="Avatar"
                      className="h-40 w-40 rounded-full border-[6px] border-white object-cover shadow-[0_15px_45px_rgba(0,0,0,.15)]"
                    />
                  ) : (
                    <div className="flex h-40 w-40 items-center justify-center rounded-full border-[6px] border-white bg-blue-50">
                      <FiUser
                        size={72}
                        className="text-blue-600"
                      />
                    </div>
                  )}

                  <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 transition group-hover:opacity-100">

                    {uploading ? (
  <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
) : (
                      <FiCamera
                        className="text-white"
                        size={28}
                      />
                    )}

                  </div>

                </div>

                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleAvatarUpload}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={handleAvatarClick}
                  className="mt-5 flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-2 font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <FiCamera />
                  Change Photo
                </button>

              </div>

              {/* Right */}

              <div className="flex-1 pb-2 text-center lg:text-left">

                <h1 className="text-4xl font-black tracking-tight text-slate-900">
                  Edit Profile
                </h1>

                <p className="mt-2 text-slate-500">
                  Keep your Hiddenly profile updated so
                  travelers know more about you.
                </p>

              </div>

            </div>

            <div className="mt-10">

                  <form
                    onSubmit={handleSave}
                  >

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                              {/* Full Name */}

                      <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Full Name
                        </label>

                        <div className="relative">

                          <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

                          <input
  type="text"
  name="fullName"
  value={form.fullName}
  onChange={handleChange}
  placeholder="Enter full name"
  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
/>

                        </div>

                      </div>

                      {/* Username */}

                      <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Username
                        </label>

                        <div className="relative">

                          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">
                            @
                          </span>

                          <input
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            placeholder="username"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                          />

                        </div>

                      </div>

                      {/* City */}

                      <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          City
                        </label>

                        <div className="relative">

                          <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

                          <input
                            type="text"
                            name="city"
                            value={form.city}
                            onChange={handleChange}
                            placeholder="Your city"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                          />

                        </div>

                      </div>

                      {/* Website */}

                      <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Website
                        </label>

                        <div className="relative">

                          <FiGlobe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

                          <input
                            type="url"
                            name="website"
                            value={form.website}
                            onChange={handleChange}
                            placeholder="https://example.com"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                          />

                        </div>

                      </div>

                      {/* Instagram */}

                      <div className="md:col-span-2">

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Instagram
                        </label>

                        <div className="relative">

                          <FiInstagram className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400" />

                          <input
                            type="text"
                            name="instagram"
                            value={form.instagram}
                            onChange={handleChange}
                            placeholder="@yourusername"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                          />

                        </div>

                      </div>

                      {/* Bio */}

                      <div className="md:col-span-2">

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Bio
                        </label>

                        <textarea
                          rows={5}
                          maxLength={MAX_BIO}
                          name="bio"
                          value={form.bio}
                          onChange={handleChange}
                          placeholder="Tell the Hiddenly community something about yourself..."
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                        <div className="mt-2 flex justify-end">

                          <span className="text-sm text-slate-500">

                            {form.bio.length}/{MAX_BIO}

                          </span>

                        </div>

                      </div>

                      {/* Interests */}

                      <div className="md:col-span-2">

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Interests
                        </label>

                        <div className="flex gap-3">

                          <input
                            value={interestInput}
                            onChange={(e) =>
                              setInterestInput(
                                e.target.value
                              )
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                addInterest();
                              }
                            }}
                            placeholder="Add an interest..."
                            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                          />

                          <button
                            type="button"
                            onClick={addInterest}
                            className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 font-semibold text-white shadow-sm transition hover:bg-blue-700"
                          >
                            <FiPlus />
                            Add
                          </button>

                        </div>

                        {form.interests.length > 0 && (

                          <div className="mt-5 flex flex-wrap gap-3">

                            {form.interests.map(
                              (interest) => (

                                <div
                                  key={interest}
                                  className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700"
                                >

                                  <span>
                                    {interest}
                                  </span>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeInterest(
                                        interest
                                      )
                                    }
                                    className="transition hover:text-red-400"
                                  >
                                    <FiX />
                                  </button>

                                </div>

                              )
                            )}

                          </div>

                        )}

                      </div>

                    </div>

                    {/* Footer */}

                    <div className="mt-10 flex flex-col justify-end gap-4 border-t border-slate-200 pt-8 sm:flex-row">

                      <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="rounded-xl border border-slate-200 px-6 py-3 font-medium text-slate-600 transition hover:bg-slate-50"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        disabled={
                          saving ||
                          uploading
                        }
                        className="flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >

                        {saving ? (
                          <>
  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
  Saving...
</>
                        ) : (
                          <>
                            <FiSave />
                            Save Changes
                          </>
                        )}

                      </button>

                    </div>

                  </form>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}