import express from "express";
import { getDate, getWeather } from "./functions.js";
import path from "path";
const app = express();
app.use((req, res, next) => {
  console.log("Request keldi");
  next();
});
app.get("/", (req, res) => {
  res.status(200).send("<h1>Home page</h1>");
});
app.get("/hello", (req, res) => {
  res.status(200).json({
    message: "Hello, Express!",
  });
});
app.get("/date", (req, res) => {
  let time = getDate();
  res.status(200).json({
    date: time,
  });
});
app.get("/random", (req, res) => {
  let random = Math.floor(Math.random() * 100) + 1;
  res.status(200).json({
    random,
  });
});
app.get("/user/:id", (req, res) => {
  const id = +req.params.id;
  res.status(200).json({
    "User ID": id,
  });
});
app.get("/double/:num", (req, res) => {
  const num = +req.params.num;
  if (!num) res.status(401).json({ error: "num is not a number" });
  res.status(200).json({
    num: num * 2,
  });
});
app.get("/sum", (req, res) => {
  let sum = Object.values(req.query)
    .map((val) => Number(val))
    .reduce((a, b) => {
      if (isNaN(a) || isNaN(b)) {
        res.status(401).json({ error: "a and b must be numbers" });
        return;
      }
    }, 0);
  res.status(200).json({
    sum,
  });
});
app.get("/reverse", (req, res) => {
  if (!req.query.text) {
    res.status(401).json({ error: "Text query is not provided" });
    return;
  }
  let reversed = req.query.text.split("").reverse().join("");
  res.status(200).json({ Reversed: reversed });
});
app.get("/info", (req, res) => {
  let info = {
    name: req.query.name ? req.query.name : "Unknown",
    age: req.query.age ? +req.query.age : "Unknown",
    city: req.query.city ? req.query.city : "Unknown",
  };
  res.status(200).json(info);
});
app.get("/math/multiply", (req, res) => {
  let a = +req.query.a;
  let b = +req.query.b;
  if (isNaN(a) || isNaN(b)) {
    res.status(401).json({ error: "a and b must be numbers" });
    return;
  }
  res.status(200).json({
    result: a * b,
  });
});
app.get("/profile/:username", (req, res) => {
  const username = req.params.username;
  res.status(200).json({
    username,
    status: ["active", "inactive"][Math.floor(Math.random() * 2)],
  });
});
app.get("/weather", async (req, res) => {
  let city = req.query.city;
  const data = await getWeather(city);
  res.status(200).json(data);
});
app.get("/savolar", (req, res) => {
  res.status(200).sendFile(path.resolve("savolar.txt"));
});
app.use((req, res) => {
  res.status(404).sendFile(path.resolve("404.html"));
});
app.listen(3000, () => {
  console.log("Sever is running on 3000 port");
});
