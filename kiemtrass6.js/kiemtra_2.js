let price = [100, 200, 300, 400];
let cnt = 0 ;
for ( let i = 0 ; i < price.length ; i++ ) {
    if ( i % 2 == 0 ) {
        cnt = cnt + price[i] ;
    }
    console.log(`${price[i]} : index ${i}`);
}
console.log(`tong la : ${cnt}`);

