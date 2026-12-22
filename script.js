
let score = 50
let grade = ''

function calculation_grade(score){

if (score >= 80) {
    grade = 'A'
} else if (score >= 70) {
    grade = 'B'
} else if (score >= 60) {
    grade = 'C'
} else if (score >= 50) {
    grade = 'D'
} else {
    grade = 'F'
}
return grade
}

//

let grade1 = calculation_grade(80)
console.log(grade1)



let scores =  [10, 20 ,30]
for (let index = 0; index < scores.length; index++){
console.log('score', scores[index])
}

scores.forEach((s) => {
    console.log('score', s)
})

scores = scores.map((s) => {
    return s * 2
})