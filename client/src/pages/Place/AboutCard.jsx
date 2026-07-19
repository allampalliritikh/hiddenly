const AboutCard = ({ description }) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
      <h2 className="mb-5 text-2xl font-semibold text-white">
        About this Place
      </h2>

      <p className="leading-8 text-slate-300">
        {description}
      </p>
    </div>
  );
};

export default AboutCard;