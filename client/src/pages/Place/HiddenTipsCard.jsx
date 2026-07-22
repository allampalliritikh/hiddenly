import { FiZap } from "react-icons/fi";

const HiddenTipsCard = ({ hiddenTips = [] }) => {
  return (
    <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-500/10">
          <FiZap
            size={24}
            className="text-yellow-400"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            Hidden Tips
          </h2>

          <p className="text-sm text-slate-400">
            Insider advice shared by locals and previous visitors.
          </p>
        </div>
      </div>

      {hiddenTips.length > 0 ? (
        <div className="space-y-5">
          {hiddenTips.map((tip, index) => (
            <div
              key={index}
              className="group flex items-start gap-4 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/40 hover:bg-yellow-500/10"
            >
              <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-yellow-500/20 text-xl">
                💡
              </div>

              <div>
                <h3 className="mb-1 font-semibold text-yellow-300">
                  Local Tip #{index + 1}
                </h3>

                <p className="leading-7 text-slate-300">
                  {tip}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/10 bg-slate-800/40 p-8 text-center">
          <div className="mb-3 text-5xl">💡</div>

          <h3 className="text-lg font-semibold text-white">
            No hidden tips yet
          </h3>

          <p className="mt-2 text-slate-400">
            Share an insider tip and help others discover this place like a local.
          </p>
        </div>
      )}
    </section>
  );
};

export default HiddenTipsCard;