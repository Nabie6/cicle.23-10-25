for (let i = 1; i <= 20; i++) {
  console.log(i);
}

for ( let e = 1; e <= 20; e++) {
    if (e % 2 ==0 ) {
    console.log("Четные : ",e);
}   
}
let sum = 0;
for ( let w = 1; w <= 20; w++) {
    if ( w % 2 !==0 ) {
    console.log("Нечетные : ",w);
}   
    sum += w;
}

    console.log('sum:', sum  ) 
