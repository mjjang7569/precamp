let 나의변수 = "철수"
// undefined
나의변수
// '철수'
나의변수 = "영희"
// '영희'
나의변수
// '영희'
const 친구이름 = "철수"
// undefined
친구이름
// '철수'
친구이름 = "영희"
// VM535:1 Uncaught TypeError: Assignment to constant variable.
//     at <anonymous>:1:6
// (anonymous) @ VM535:1Understand this error
const 철수가진돈 = 5000
// undefined
const 영희가진돈 = 3000
// undefined
const 총합계 = 철수가진돈 + 영희가진돈
// undefined
총합계
// 8000
const 철수가진돈2 = "1000"
// undefined
const 영희가진돈2 = 5000
// undefined
const 총합계2 = 철수가진돈 + 영희가진돈
// undefined
총합계2
// '10005000'
 const a = 1
// undefined
const b = 3
// undefined
const c = "5"
// undefined
const total = a +b+c
// undefined
total
// '45'