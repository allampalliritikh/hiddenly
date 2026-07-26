import { FiStar } from "react-icons/fi";
import { FaStar } from "react-icons/fa";

const StarRating = ({
  rating,
  onChange,
  size = 28,
  readonly = false,
}) => {
  return (
    <div className="flex items-center gap-2">
      {[1, 2, 3, 4, 5].map((star) => {
        const FilledIcon = star <= rating ? FaStar : FiStar;

        return (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => !readonly && onChange(star)}
            className={`transition duration-200 ${
              readonly
                ? "cursor-default"
                : "hover:scale-125 active:scale-95"
            }`}
          >
            <FilledIcon
              size={size}
              className={
                star <= rating
                  ? "text-yellow-400"
                  : "text-slate-500"
              }
            />
          </button>
        );
      })}

      <span className="ml-2 text-sm font-medium text-slate-600">
        {rating}/5
      </span>
    </div>
  );
};

export default StarRating;