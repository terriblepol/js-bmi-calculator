function calculateBmi(weightKg, heightMeters) {
  if (weightKg <= 0 || heightMeters <= 0) throw new Error("Invalid measurements");
  return weightKg / heightMeters ** 2;
}

function category(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obesity";
}

if (require.main === module) {
  const bmi = calculateBmi(Number(process.argv[2] ?? 70), Number(process.argv[3] ?? 1.75));
  console.log(`${bmi.toFixed(1)} — ${category(bmi)}`);
}

module.exports = { calculateBmi, category };

