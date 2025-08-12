const calculateBmi = (height: number, weight: number): string => {
  const bmi = weight / ((height / 100) * (height / 100));
  if (bmi < 18.5) {
    return "Underweight";
  } else if (bmi < 24.9) {
    return "Normal (healthy weight)";
  } else if (bmi < 29.9) {
    return "Overweight";
  } else {
    return "Obesity";
  }
};

const parseArguments = (args: string[]): [number, number] => {
  if (args.length !== 4) {
    throw new Error(
      "Please provide exactly two arguments: height in cm and weight in kg."
    );
  }
  const height = Number(args[2]);
  const weight = Number(args[3]);
  if (isNaN(height) || isNaN(weight)) {
    throw new Error("Both height and weight must be valid numbers.");
  }
  return [height, weight];
};
if (require.main === module) {
  const [height, weight] = parseArguments(process.argv);
  console.log(calculateBmi(height, weight));
}

export { calculateBmi };
