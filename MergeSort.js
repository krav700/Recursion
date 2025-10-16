#!/usr/bin/node
let TestArray = [105, 79, 100, 110];
mergeSort(TestArray);
console.log(TestArray);

function mergeSort(array) {

    sort(0, array.length - 1);

    function sort(start, end) {   
        if (start < end) {
            let mid = Math.floor((start + end) / 2);
            sort(start, mid);
            sort(mid + 1, end);
            merge(start, mid, end, array);
        }
    }


}

function merge(start, mid, end, array) {

    let A = [];
    let B = [];

    if (end - start != 1) {
        A = array.slice(start, mid + 1);
        B = array.slice(mid + 1, end + 1);
    }  else {
        A = [array[start]];
        B = [array[end]];
    }

    let i = 0;
    let j = 0;
    let k = start;

    while (i <= A.length - 1 && j <= B.length - 1) {
        if (A[i] < B[j]) {
            array[k++] = A[i++];

        } else {
            array[k++] = B[j++];
        }
    }

    for (let ii = i; ii < A.length; ii++) {
        array[k++] = A[ii];
    }

    for (let jj = j; jj < B.length; jj++) {
        array[k++] = B[jj];
    }


}
