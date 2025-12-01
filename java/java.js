const class1Students = {
  1: { name: "Bolor", grade: 95 },
  2: { name: "Anu", grade: 87 },
  3: { name: "Temuujin", grade: 78 },
  4: { name: "Delger", grade: 83 },
  5: { name: "Zolzaya", grade: 92 },
};

const calculateAverage = (students) => {
  const studentsArr = Object.values(students);
  let totalGrade = 0;
  for (let x = 0; x < studentsArr.length; x++) {
    totalGrade = totalGrade + studentsArr[x].grade;
  }
  return totalGrade / studentsArr.length;
};

const findAboveAverageStudents = (students) => {
  const average = calculateAverage(students);
  return(average)
};

console.log(findAboveAverageStudents(class1Students));


// const findHighestScoreStudent = (students) => {

// }



// const findLowestScoreStudent = (students)