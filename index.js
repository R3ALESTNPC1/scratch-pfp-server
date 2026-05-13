const express = require("express");
const fetch = require("node-fetch");

const app = express();

app.get("/", (req, res) => {
  res.send("server running");
});

app.get("/pfp", async (req, res) => {
  const user = req.query.user;

  try {
    const data = await fetch(`https://api.scratch.mit.edu/users/${user}`);
    const json = await data.json();

    const id = json.id;

    const pfp =
      `https://uploads.scratch.mit.edu/get_image/user/${id}_90x90.png`;

    res.send(pfp);
  } catch (e) {
    res.send("");
  }
});

app.listen(3000, () => console.log("running"));
