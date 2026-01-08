const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./connect");
const URLRoute = require("./routes/url");
const URL = require("./models/url.js");

dotenv.config();

const app = express();
const PORT = 8000;

app.use(express.json()); //body pars main error aayi thi.

connectDB();

app.use("/url", URLRoute);

app.get("/:shortId", async (req, res) => {
  try {
    const { shortId } = req.params;

    if (shortId === "favicon.ico") {
      return res.status(204).end();
    }

    console.log("Requested shortId:", shortId);

    const entry = await URL.findOneAndUpdate(
      { shortId },
      {
        $push: { visitedHistory: { timestamp: Date.now() } },
      }
    );

    if (!entry) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    return res.redirect(entry.redirectURL);
  } catch (error) {
    console.error("Redirect error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});


// Server
app.listen(PORT, () => console.log("Server is running on port", PORT));
