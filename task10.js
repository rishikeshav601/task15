// Use a for loop to print all numbers from 1 to 50, but skip multiples of 5 using continue

for(let i =1; i <= 50; i++ ){
    if(i % 5 === 0) continue ;
    console.log(i);
}