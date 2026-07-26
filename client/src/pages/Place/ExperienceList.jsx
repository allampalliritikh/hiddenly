import {
  useCallback,
  useEffect,
  useImperativeHandle,
  forwardRef,
  useState,
} from "react";

import ExperienceCard from "./ExperienceCard";
import { experienceService } from "../../services/experience.service";

const ExperienceList = forwardRef(
  ({ placeId, onExperienceUpdated }, ref) => {
    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchExperiences = useCallback(async () => {
      try {
        setLoading(true);

        const response =
          await experienceService.getExperiencesByPlace(
            placeId
          );

        setExperiences(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, [placeId]);

    useImperativeHandle(ref, () => ({
      refresh: fetchExperiences,
    }));

    useEffect(() => {
      fetchExperiences();
    }, [fetchExperiences]);

    const handleDelete = (experienceId) => {
      setExperiences((prev) =>
        prev.filter(
          (experience) =>
            experience._id !== experienceId
        )
      );

      if (onExperienceUpdated) {
        onExperienceUpdated();
      }
    };

    const handleUpdate = async (
      updatedExperience
    ) => {
      setExperiences((prev) =>
        prev.map((experience) =>
          experience._id ===
          updatedExperience._id
            ? updatedExperience
            : experience
        )
      );

      if (onExperienceUpdated) {
        await onExperienceUpdated();
      }
    };

    if (loading) {
      return (
        <div className="mt-10 text-center text-slate-500">
          Loading experiences...
        </div>
      );
    }

    return (
      <section className="mt-14">
        <h2 className="mb-8 text-3xl font-bold text-slate-900">
          Community Experiences
        </h2>

        {experiences.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center">
            <h2 className="text-2xl font-bold text-slate-900">
              No Experiences Yet
            </h2>

            <p className="mt-3 text-slate-500">
              Be the first person to share your
              experience.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {experiences.map((experience) => (
              <ExperienceCard
                key={experience._id}
                experience={experience}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))}
          </div>
        )}
      </section>
    );
  }
);

export default ExperienceList;