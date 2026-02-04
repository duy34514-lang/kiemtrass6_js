let nameStu = `Quý, Nam, Lan, Hùng, Nam` ;
console.log(nameStu);
let studen_2 = [] ;
let studen = [] ;
studen = nameStu.split(", ") ;
console.log(studen);
studen = [...studen_2] ;
studen_2.reverse() ;
console.log(studen_2);

let flag = 1 ;
for ( let i = 0 ; i < studen.length ; i++ ) {
    if ( studen[i] == "Lan") {
        flag = 0 ;
    }
}
if ( flag ) {
    console.log("không có tên Lan trong mảng");
    
} else {
    console.log("có tên Lan trang mảng");   
}
i = 0 ;
flag = 1 ;
for ( i = 0 ; i < studen.length ; i++ ) {
    if ( studen[i] == "Nam") {
        console.log(`teen Nam đầu tiên ở vị trí index ${i}`);
        flag = 0 ;
    }
}
if ( flag ) {
    console.log("không có tên Lan trong mảng");
}
