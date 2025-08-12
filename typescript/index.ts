import express from "express";
import { calculateBmi } from "./bmiCalculator";
import { calculateExercise } from "./exerciseCalculator";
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

app.post("/exercises", express.json(), (req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const target: any = req.body.target;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const dailyExercises: any = req.body.daily_exercises;
  if (target === undefined || dailyExercises === undefined) {
    return res.status(400).send({ error: "parameters missing" });
  }
  if (
    typeof target !== "number" ||
    !Array.isArray(dailyExercises) ||
    dailyExercises.some((day) => typeof day !== "number")
  ) {
    return res.status(400).send({ error: "malformatted parameters" });
  }
  const result = calculateExercise(target, dailyExercises);
  return res.send(result);
});

const port = 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
