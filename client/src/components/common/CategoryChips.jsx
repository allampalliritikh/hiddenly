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
                  transition-all
                  duration-300
                  active:scale-95
                  ${
                    isActive
                      ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-200"
                      : "border-slate-200 bg-white text-slate-600 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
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