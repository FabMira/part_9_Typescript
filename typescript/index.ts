import express from "express";
import { calculateBmi } from "./bmiCalculator";
const app = express();

app.get("/Hello", (_req, res) => {
  res.send("Hello Full Stack!");
});

app.get("/bmi", (req, res) => {
  const height = Number(req.query.height);
  const weight = Number(req.query.weight);
  if (isNaN(height) || isNaN(weight)) {
    return res.status(400).send({ error: "malformatted parameters" });
  }
  const bmi = calculateBmi(height, weight);
  return res.send({
    wheight: weight,
    height: height,
    bmi,
  });
});

const port = 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
