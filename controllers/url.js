const {nanoid}=require("nanoid");
const URL=require("../models/url");


async function handleGenerateNewShortURL(req, res) {
  const { url } = req.body || {};

  if (!url) {
    return res.status(400).json({ error: "URL not found" });
  }

  let redirectURL = url;

  if (
    !redirectURL.startsWith("http://") &&
    !redirectURL.startsWith("https://")
  ) {
    redirectURL = "https://" + redirectURL;
  }

  const shortId = nanoid(8);

  await URL.create({
    shortId,
    redirectURL,
    visitedHistory: [],
  });

  return res.json({ id: shortId });
}



module.exports={
    handleGenerateNewShortURL,
}