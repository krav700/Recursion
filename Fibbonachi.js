#!/usr/bin/node

function fibs(n) {
    let array = [0, 1];
    if (n <= 0) {
        return [];
    } else if (n == 1) {
        return array.splice(0,1);
    }  else if (n == 2) {
        return array;
    }

    for (let i = 0; i < n - 2; i++) {
        array.push(array[i] + array[i + 1]);
    }
    return array;
}
function fibsRec(n, array = new Array(n).fill(0)) {

        function fibsRecRec(n) {
            if (n < 2) {
                return n;
            }

            array[n - 1]++;

            return fibsRecRec(n - 1) + fibsRecRec(n - 2);
        }
        fibsRecRec(n);

        for (let i = 1; i < array.length / 2; i++) {
            let temp = array[i];
            array[i] = array[array.length - i];
            array[array.length - i] = temp;
        }

        return array;
}

console.log(fibsRec(8));
console.log(fibsRec(8));