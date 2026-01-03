const getDividerRecursive = (a, b) => {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Помилка: Аргументи мають бути числами!");
  }

  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0) {
    throw new Error("Помилка: Числа мають бути цілими та позитивними!");
  }

  if (b === 0) {
    return a;
  }

  return getDividerRecursive(b, a % b);
};

try {
  console.log("--- Рекурсія (Без використання $) ---");

  console.log("НСД(45, 15) = " + getDividerRecursive(45, 15));

  console.log("НСД(24, 15) = " + getDividerRecursive(24, 15));

  console.log("НСД(24, 23) = " + getDividerRecursive(24, 23));

  console.log(getDividerRecursive(24, "текст"));
} catch (error) {
  console.error("Ой! Сталася біда: " + error.message);
}
