const fib = (num) => {
  let previousNum = 1;
  let secondPreviousNum = 0;
  const resultArr = [];
  if (num == 0) {
    return resultArr;
  }
  resultArr[0] = 0;
  if (num >= 2) {
    resultArr[1] = 1;
  }
  for (let i = 2; i < num; i++) {
    let currentNumber = previousNum + secondPreviousNum;
    secondPreviousNum = previousNum;
    previousNum = currentNumber;
    resultArr.push(currentNumber);
  }
  return resultArr;
};

const fibRecursive = (num, resultArr = [0, 1]) => {
  if (num == 1) {
    return [0];
  } else if (num == 2) {
    return [0, 1];
  } else if (num === 0) {
    return [];
  } else if (num < 0) {
    return undefined;
  } else {
    resultArr[num - 1] =
      fibRecursive(num - 1, resultArr)[num - 2] +
      fibRecursive(num - 1, resultArr)[num - 3];
  }

  return resultArr;
};

export { fib, fibRecursive };
