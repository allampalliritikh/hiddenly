import { useEffect, useState, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";

import { placeService } from "../../services/place.service";

import PlaceHeader from "./PlaceHeader";
import ImageGallery from "./ImageGallery";
import ActionBar from "./ActionBar";
import AboutCard from "./AboutCard";
import QuickInfoCard from "./QuickInfoCard";
import FeaturesCard from "./FeaturesCard";
import MustTryCard from "./MustTryCard";
import HiddenTipsCard from "./HiddenTipsCard";
import CreatorCard from "./CreatorCard";
import ExperienceList from "./ExperienceList";
import AddExperienceForm from "./AddExperienceForm";
import MapCard from "./MapCard";
import SimilarPlaces from "./SimilarPlaces";
import StickyPlaceBar from "./StickyPlaceBar";

const Place = () => {
  const { id } = useParams();

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const experienceListRef = useRef(null);

  const fetchPlace = useCallback(async () => {
    try {
      setLoading(true);

      const response = await placeService.getPlaceById(id);

      setPlace(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load place.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchPlace();
  }, [fetchPlace]);

  if (loading) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-6">
        <h2 className="text-2xl font-semibold text-slate-900">
          Loading place...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-6">
        <h2 className="text-2xl font-semibold text-red-600">
          {error}
        </h2>
      </div>
    );
  }

  if (!place) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-6">
        <h2 className="text-2xl font-semibold text-slate-900">
          Place not found.
        </h2>
      </div>
    );
  }
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <StickyPlaceBar
        place={place}
        onPlaceUpdate={setPlace}
      />

      <PlaceHeader place={place} />

      <ImageGallery
        images={place.images}
        placeName={place.name}
      />

      <ActionBar
        place={place}
        onPlaceUpdate={setPlace}
      />

      <AboutCard description={place.description} />

      <QuickInfoCard place={place} />

      <MapCard place={place} />

      <SimilarPlaces placeId={place._id} />

      <FeaturesCard place={place} />

      <MustTryCard mustTry={place.mustTry} />

      <HiddenTipsCard hiddenTips={place.hiddenTips} />

      <CreatorCard creator={place.createdBy} />

      <AddExperienceForm
        placeId={place._id}
        onSuccess={async () => {
  await experienceListRef.current?.refresh();
  await fetchPlace();
}}
      />

      <ExperienceList
        ref={experienceListRef}
        placeId={place._id}
        onExperienceUpdated={fetchPlace}
      />
    </section>
  );
};

export default Place;