interface result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

const calculateExercise = (daysTrained: number[], target: number): result => {
  const periodLength = daysTrained.length;
  const trainingDays = daysTrained.filter((day) => day > 0).length;
  const average = daysTrained.reduce((a, b) => a + b, 0) / periodLength;

  const success = average >= target;
  let rating: number;
  let ratingDescription: string;

  if (Math.round(average) < target) {
    rating = 1;
    ratingDescription = "You need to work harder to reach your goal.";
  } else if (Math.round(average) === target) {
    rating = 2;
    ratingDescription = "Not too bad but you can do better.";
  } else {
    rating = 3;
    ratingDescription = "Excellent job! You exceeded your goal.";
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

console.log(calculateExercise([3, 0, 2, 4.5, 0, 3, 1], 2));
