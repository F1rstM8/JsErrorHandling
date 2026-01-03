const getDividerIterative = (a, b) => {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Помилка: Аргументи мають бути числами!");
  }
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0) {
    throw new Error("Помилка: Числа мають бути цілими та позитивними!");
  }

  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }

  return a;
};

try {
  console.log("\n--- Цикл (Без рекурсії) ---");
  console.log(`НСД(45, 15) = ${getDividerIterative(45, 15)}`);
  console.log(`НСД(100, 25) = ${getDividerIterative(100, 25)}`);
  console.log(getDividerIterative(24, 1.5));
} catch (error) {
  console.error("Увага, помилка:", error.message);
}
