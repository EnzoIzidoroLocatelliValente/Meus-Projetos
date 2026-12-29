
function sortear() {
let todosNum = []
    for (let i = 0; i < 6; i++) {
    let n = Math.floor(Math.random() * 60)+1
    
        if (todosNum.includes(n)) {
            i--
        } 
        else {
            todosNum.push(n)
        }
    }
    
todosNum.sort((a, b) => a - b);

document.getElementById("numero").innerHTML = todosNum
console.log(todosNum)
}