export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_TOKEN}`, // for Vite
  },
};

export const IMG_CDN_URL = import.meta.env.VITE_IMG_CDN_URL;

export const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${
  import.meta.env.VITE_GOOGLE_API_KEY
}`;

export const logo_URL = "https://ibb.co/gZBXJCbG";
