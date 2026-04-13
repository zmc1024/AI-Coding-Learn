function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

// Example usage:
// let arr = [5, 3, 8, 4, 2];
// console.log(bubbleSort(arr)); // [2, 3, 4, 5, 8]


// 二分法（二分查找）实现
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  // 下面这段代码实现了二分查找算法，用于在有序数组 arr 中查找目标元素 target
  // 通过 left 和 right 定义查找区间，每次比较中间元素 arr[mid] 和 target
  // 如果相等则返回其索引，如果 arr[mid] < target 则继续在右半部分查找，否则在左半部分查找
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      return mid; // 找到目标元素，返回其索引
    } else if (arr[mid] < target) {
      left = mid + 1; // 向右半部分查找
    } else {
      right = mid - 1; // 向左半部分查找
    }
  }
  return -1; // 未找到目标元素，返回-1
}

// 示例用法：
// let arr = [1, 2, 3, 4, 5, 8];
// console.log(binarySearch(arr, 4)); // 输出: 3


