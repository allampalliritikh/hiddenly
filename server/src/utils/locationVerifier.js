const axios = require("axios");

const verifyGoogleMapsLocation = async (googleMapsUrl) => {
  if (!googleMapsUrl) {
    throw new Error("Google Maps link is required");
  }

  const response = await axios.get(googleMapsUrl, {
    maxRedirects: 0,
    validateStatus: (status) => status >= 300 && status < 400,
  });

  const redirectedUrl = response.headers.location;

  if (!redirectedUrl) {
    throw new Error("Invalid Google Maps link");
  }

  const match = redirectedUrl.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);

  if (!match) {
    throw new Error("Unable to extract location");
  }

  const latitude = Number(match[1]);
  const longitude = Number(match[2]);

  const geo = await axios.get(
    "https://nominatim.openstreetmap.org/reverse",
    {
      params: {
        lat: latitude,
        lon: longitude,
        format: "jsonv2",
      },
      headers: {
        "User-Agent": "Hiddenly",
      },
    }
  );

  return {
    latitude,
    longitude,
    placeName: geo.data.name || geo.data.display_name,
    address: geo.data.display_name,
    city:
      geo.data.address.city ||
      geo.data.address.town ||
      geo.data.address.village ||
      "",
    state: geo.data.address.state || "",
    country: geo.data.address.country || "",
  };
};

module.exports = verifyGoogleMapsLocation;