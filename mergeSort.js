const mergeSort = (arr) => {
  if (arr.length <= 1) {
    return arr;
  } else {
    const midPoint = Math.floor(arr.length / 2);
    const halfOne = arr.slice(0, midPoint);
    const halfTwo = arr.slice(midPoint);

    const sortedArrOne = mergeSort(halfOne);
    const sortedArrTwo = mergeSort(halfTwo);

    const finalArr = [];
    for (let i = 0; i < arr.length; i++) {
      if (sortedArrOne.length === 0) {
        finalArr.push(...sortedArrTwo);
        break;
      } else if (sortedArrTwo.length === 0) {
        finalArr.push(...sortedArrOne);
        break;
      } else {
        if (sortedArrOne[0] < sortedArrTwo[0]) {
          finalArr.push(sortedArrOne[0]);
          sortedArrOne.shift();
        } else {
          finalArr.push(sortedArrTwo[0]);
          sortedArrTwo.shift();
        }
      }
    }

    return finalArr;
  }
};

export default mergeSort;
