function fibs(n) {
  const result = [];

  for (let i = 1; i <= n; i++) {
    if (result.length <= 1) {
      result.push(result.length);
    } else {
      const newNum = result.at(-1) + result.at(-2);
      result.push(newNum);
    }
  }
  return result;
}

function fibsRec(n) {
  console.log(n);

  if (n === 1) {
    return [0];
  } else if (n === 2) {
    return [0, 1];
  } else {
    const lastArr = fibsRec(n - 1);
    const newNum = lastArr.at(-1) + lastArr.at(-2);
    return lastArr.concat(newNum);
  }
}

function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const middle = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, middle));
  const right = mergeSort(arr.slice(middle));
  return merge(left, right, left.length - 1, right.length - 1);
}

function merge(a, b, m, n) {
  let i = 0;
  let j = 0;
  let k = 0;
  const c = [];

  while (i <= m && j <= n) {
    if (a[i] < b[j]) {
      c[k] = a[i];
      k++;
      i++;
    } else {
      c[k] = b[j];
      k++;
      j++;
    }
  }

  for (; i <= m; i++) {
    c[k] = a[i];
    k++;
  }

  for (; j <= n; j++) {
    c[k] = b[j];
    k++;
  }

  return c;
}
