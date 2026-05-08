function foobar(x, y) {
    let z = 3;
    x = x + 1;
    y = y + 2;
    return x + y + z;
}

let x = 5;
let y = 10;
let z = 100;
foobar(y,x);
console.log(z);