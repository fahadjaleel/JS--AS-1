// user input for 5 subjects
let totalsubject = 5
let totalmark = 0

// loops to take marks from the user
for (let i = 1; i<= totalsubject; i++){
    let marks = Number(prompt("enter the mark for subject" + i +":"))
    totalmark = totalmark + marks
}

// calculate the average
let average = totalmark / totalsubject

// defining grades 
let grade 

 if (average >= 90){
    grade = "A+"
 }else if (average >= 80){
    grade = "A"
 }else if (average >= 70){
    grade = "B"
 }else if  (average >= 60){
    grade = "C"
 }else if (average  >=50){
    grade = "D"
 }else {
    grade = "F"
 }



 console.log("Total mark : " + totalmark)
 console.log("Average marks : ") + average
 console.log("Grade : " + grade)