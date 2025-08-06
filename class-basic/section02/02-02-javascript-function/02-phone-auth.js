Math.floor(Math.random()*1000000)


String(Math.floor(Math.random() * 1000000)).padStart(6,"0")
// '060986'
const 나의인증번호 = String(Math.floor(Math.random() * 1000000)).padStart(6,"0")
// undefined
나의인증번호
// '711629'
나의인증번호
// '711629'
나의인증번호
// '711629'
function 인증번호생성(){
    const 나의인증번호 = String(Math.floor(Math.random() * 1000000)).padStart(6,"0")
    console.log(나의인증번호)
}
// undefined
인증번호생성()
// 246710