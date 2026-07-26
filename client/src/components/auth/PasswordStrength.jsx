const PasswordStrength = ({ password }) => {
  const getStrength = () => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  };

  const strength = getStrength();

  const colors = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-lime-500",
    "bg-green-500",
  ];

  const labels = [
    "Very Weak",
    "Weak",
    "Medium",
    "Strong",
    "Very Strong",
  ];

  return (
    <div className="mt-3">
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full transition-all duration-300 ${colors[strength]}`}
          style={{
            width: `${(strength + 1) * 20}%`,
          }}
        />
      </div>

      <p className="mt-2 text-sm text-slate-500">
        Password Strength:
        <span className="ml-2 font-semibold text-slate-900">
          {labels[strength]}
        </span>
      </p>
    </div>
  );
};

export default PasswordStrength;