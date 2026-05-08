function dogAge(){
    let age = prompt("whats your dog age");
    alert("your dog human age is " + ((age - 2)*4+21));
}

function milk(money){
    const price = 1.5;
    console.log(`you can buy ${Math.floor(money/price)} bottles of milk`)
    return (money%price);
}

//console.log(`You have ${milk(10)} dollar left`);

function loveCalculator(name1, name2){
    let number = Math.floor(Math.random()*100)+1;

    console.log(`${name1} and ${name2} have a ${number}% love score ${number > 50 ? "<3" : "):"}`)
}

//loveCalculator("vanesa","sebas");

function fizzBuzz(){
    let array = [];

    for (let i = 1 ; i <= 100 ; i++){
        if (i % 3 === 0 && i % 5 === 0){ array.push("fizzBuzz");
        }else if (i % 3 === 0){ array.push("Fizz");
        }else if (i % 5 === 0){ array.push("Buzz");
        }else{ array.push(i) }
    }

    console.log(array);
}

//fizzBuzz();

function song(){
    for (let i = 100 ; i > 2 ; i--){
        console.log(`${i} bottles of beer on the wall, ${i} bottles of beer, Take 1 down, pass it around, ${i-1} bottles of beer on the wall`);
    }
    console.log(`2 bottles of beer on the wall, 2 bottles of beer, Take 1 down, pass it around, 1 bottle of beer on the wall`);

    console.log(`1 bottle of beer on the wall, 1 bottle of beer, Take 1 down, pass it around, no more bottles of beer on the wall`);

    console.log(`no more bottles of beer on the wall, no more bottles of beer, Take 1 down, pass it around, 99 of beer on the wall`);
}

//song();

function fibonacciSequence(times){
    let a = 0;
    let b = 1;
    let output = [];

    for (let i = 0 ; i < times ; i++){
        output.push(a);
        [a,b] = [b, a+b];
    }
    
    return output;
}

console.log(fibonacciSequence(10));