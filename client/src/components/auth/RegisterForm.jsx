import AvatarUpload from "./AvatarUpload";
import PasswordStrength from "./PasswordStrength";
import InterestSelector from "./InterestSelector";

const RegisterForm = ({
  formData,
  preview,
  loading,
  handleChange,
  handleAvatar,
  handleSubmit,
  interests,
  setInterests,
}) => {
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <AvatarUpload
        preview={preview}
        onChange={handleAvatar}
      />

      <input
        type="text"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        placeholder="Full Name"
        className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 text-white outline-none focus:border-cyan-500"
        required
      />

      <input
        type="text"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
        className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 text-white outline-none focus:border-cyan-500"
        required
      />

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
        className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 text-white outline-none focus:border-cyan-500"
        required
      />

      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
        className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 text-white outline-none focus:border-cyan-500"
        required
      />

      <PasswordStrength
        password={formData.password}
      />

      <input
        type="password"
        name="confirmPassword"
        value={formData.confirmPassword}
        onChange={handleChange}
        placeholder="Confirm Password"
        className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 text-white outline-none focus:border-cyan-500"
        required
      />

      <textarea
        rows={3}
        name="bio"
        value={formData.bio}
        onChange={handleChange}
        placeholder="Tell us something about yourself..."
        className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 text-white outline-none focus:border-cyan-500"
      />

      <input
        type="text"
        name="city"
        value={formData.city}
        onChange={handleChange}
        placeholder="City"
        className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 text-white outline-none focus:border-cyan-500"
      />

      <InterestSelector
        selected={interests}
        onChange={setInterests}
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-2xl bg-cyan-500 py-4 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60"
      >
        {loading
          ? "Creating Account..."
          : "Create Account"}
      </button>
    </form>
  );
}
export default RegisterForm;