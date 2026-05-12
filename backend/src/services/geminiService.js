const axios = require("axios");

const generateBlogContent = async (topic) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-3.1-flash-lite-preview:generateContent?key=${apiKey}`;//AIzaSyAlqVNnJ-Le57vF2LBvuxe7vK8XkNu829U

    console.log("USING URL:", url); // debug

    const response = await axios.post(url, {
      contents: [
        {
          parts: [
            {
              text: `Write a 300-word blog on "${topic}" in simple language with headings.`,
            },
          ],
        },
      ],
    });

    console.log("FULL RESPONSE:", JSON.stringify(response.data, null, 2));

    const text =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error("No content returned from Gemini");
    }

    return text;

  } catch (error) {
    console.error("REAL ERROR:", error.response?.data || error.message);
    throw new Error("Failed to generate content");
  }
};

module.exports = { generateBlogContent };