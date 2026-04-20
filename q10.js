function gradeScore(score) {
    if (score >= 90 && score <= 100) {
    return "A"
    } else if (score >= 80) {
        return "B"
    }
    else if (score >= 70) {
        return "C"
    }
    else if (score >= 60) {
        return "D"
    }
    else  {
        return "F"
    }
}


const students = [
    {name: "Amara", score: 88},
    {name: "Soliu", score: 99},
    {name: "Oladimeji", score: 72},
    {name: "Abubakar", score: 65}
]


function summarizedStudent(students) {
    return students.map( student => {
        const grade = gradeScore(student.score);
        return `${student.name} scored ${student.score} - Grade: ${grade}`
    });
}

console.log(summarizedStudent(students))
