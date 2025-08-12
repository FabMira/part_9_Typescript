interface result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

const calculateExercise = (
  target: number,
  dailyExercises: number[]
): result => {
  const periodLength = dailyExercises.length;
  const trainingDays = dailyExercises.filter((day) => day > 0).length;
  const average = dailyExercises.reduce((a, b) => a + b, 0) / periodLength;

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

const parseExerciseArguments = (args: string[]): [number, number[]] => {
  if (args.length < 4) {
    throw new Error(
      "Please provide at least one day of training and a target."
    );
  }
  const target = Number(args[2]);
  const daysTrained = args.slice(3).map(Number);

  if (isNaN(target) || daysTrained.some(isNaN)) {
    throw new Error("All inputs must be valid numbers.");
  }

  return [target, daysTrained];
};

if (require.main === module) {
  const [target, daysTrained] = parseExerciseArguments(process.argv);
  if (daysTrained.length === 0) {
    throw new Error("At least one day of training must be provided.");
  }
  console.log(calculateExercise(target, daysTrained));
}

export { calculateExercise };
