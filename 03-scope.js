let i = 3;
let j = 100;

{
    let i = 4;
    console.log(i);
    {
        console.log(i);
        console.log(j);
        let z = 50;
    }
    console.log(z);
}