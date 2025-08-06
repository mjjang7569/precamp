const 분 = Math.floor(172/60)
const 초 = 172 % 60

let time = 180
setInterval(function(){
    const 분 = Math.floor(time/60)
    const 초 = time % 60
    console.log(분 + ":" + 초)
    time -= 1
}, 1000)
