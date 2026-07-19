import { HOME_CATEGORIES } from "../../constants/categories";
import { useSearch } from "../../context/SearchContext";

const CategoryChips = () => {
  const { selectedCategory, setSelectedCategory } = useSearch();

  const handleCategoryClick = (category) => {
    if (selectedCategory === category.label) {
      setSelectedCategory("");
      return;
    }

    setSelectedCategory(category.label);
  };

  return (
    <section className="px-6 pb-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex gap-4 overflow-x-auto scrollbar-none">
          {HOME_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.label;

            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category)}
                className={`
                  whitespace-nowrap
                  rounded-full
                  border
                  px-6
                  py-3
                  text-sm
                  font-medium
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  active:scale-95
                  ${
                    isActive
                      ? "border-cyan-400 bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30"
                      : "border-white/10 bg-white/5 text-slate-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300"
                  }
                `}
              >
                <span className="mr-2">{category.emoji}</span>
                {category.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryChips;