const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const FILE = "data.json";

// auto create file if missing
function readData() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, "[]");
  }
  return JSON.parse(fs.readFileSync(FILE));
}

function writeData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// Get all posts
app.get("/posts", (req, res) => {
  res.json(readData());
});

// Add post
app.post("/posts", (req, res) => {
  const posts = readData();
  const newPost = {
    id: Date.now(),
    place: req.body.place,
    days: req.body.days,
    budget: req.body.budget,
    story: req.body.story,
    tips: req.body.tips,
    likes: 0
  };
  posts.push(newPost);
  writeData(posts);
  res.send("Post Added");
});

// Like post
app.put("/posts/:id/like", (req, res) => {
  const posts = readData();
  const id = parseInt(req.params.id);

  posts.forEach(p => {
    if (p.id === id) p.likes++;
  });

  writeData(posts);
  res.send("Liked");
});

// Delete post
app.delete("/posts/:id", (req, res) => {
  let posts = readData();
  const id = parseInt(req.params.id);
  posts = posts.filter(p => p.id !== id);
  writeData(posts);
  res.send("Deleted");
});

// Search
app.get("/search", (req, res) => {
  const q = req.query.q.toLowerCase();
  const posts = readData();
  const result = posts.filter(p =>
    p.place.toLowerCase().includes(q)
  );
  res.json(result);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
