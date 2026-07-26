const AboutCard = ({ description }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-5 text-2xl font-semibold text-slate-900">
        About this Place
      </h2>

      <p className="leading-8 text-slate-600">
        {description}
      </p>
    </div>
  );
};

export default AboutCard;
