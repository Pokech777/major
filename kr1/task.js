function solveTask() {
  let aField = document.getElementById("a");
  let bField = document.getElementById("b");
  let cField = document.getElementById("c");
  let mField = document.getElementById("m");
  let kField = document.getElementById("k");
  let result = document.getElementById("result");
  let answer = document.getElementById("answer");
  result.value = "";

  if (!aField.reportValidity() || !bField.reportValidity() ||
      !cField.reportValidity() || !mField.reportValidity() || !kField.reportValidity()) {
    answer.innerText = "Заполните все пять полей положительными числами.";
    return false;
  }

  let a = Number(aField.value);
  let b = Number(bField.value);
  let c = Number(cField.value);
  let m = Number(mField.value);
  let k = Number(kField.value);

  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) ||
      !Number.isFinite(m) || !Number.isFinite(k) ||
      a <= 0 || b <= 0 || c <= 0 || m <= 0 || k <= 0) {
    answer.innerText = "Ошибка: все размеры должны быть конечными числами больше нуля.";
    return false;
  }

  let abFits = (a <= m && b <= k) || (b <= m && a <= k);
  let acFits = (a <= m && c <= k) || (c <= m && a <= k);
  let bcFits = (b <= m && c <= k) || (c <= m && b <= k);

  if (abFits || acFits || bcFits) {
    result.value = "Коробка пройдёт";
  } else {
    result.value = "Коробка не пройдёт";
  }
  answer.innerText = "Коробка " + a + " × " + b + " × " + c +
    "; дверь " + m + " × " + k + ": " + result.value + ".";
  return true;
}
