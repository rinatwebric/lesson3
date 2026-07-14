const grades = [10, 7, 8, 4, 5, 1];

console.log(typeof grades);

grades.push(10)
grades[4] = 5
const lessonN = 10;
const lessonGrade = grades[lessonN - 1];
// delete grades[0]

if (lessonGrade) {
  console.log("За " + lessonN + " урок студент получил", lessonGrade);
} else  {
  console.warn("Домашнее задание за " + lessonN + " урок не выполнено!");
}

let totalGrade = 0;

// loap - цикл

for (const grade of grades) {
  totalGrade += grade;
}

console.log("Студент выполнил:", grades.length);
console.log('Оценки', grades);
console.log("Итоги месяца:", totalGrade)

const lessons = [1,1,1, 'Online', 'Online', 0, 0, 0]

let totalLessons = 0;

for(const lesson of lessons) {
  if (lesson === 1 || lesson === 'Online') {
    totalLessons++;
  }
}

console.log("Итоги месяца посещения:", totalLessons  + " из " + lessons.length)

// false: false, undefined, null, 0, "", NaN

const bankCard = '4512148867678888';

let maskedBankCard = "";

for(let i = 0; i < bankCard.length; i++){

  if(i >= 4 && i <= 12) {
    maskedBankCard += "*";
  } else {
    maskedBankCard += bankCard[i];
  }
}

console.log("Mask", maskedBankCard);

for(let i = 0; i < lessons.length; i++) {

  let message = "";

  if (lessons[i] === 1) {
    message = "Был в офисе";
  } else if (lessons[i] === 'online') {
    message = "был онлайн";
  } else if (lesson[i] === 0) {
    message = "отуствовал"
  }
  console.log("На ", + (i + 1) +" уроке студент " + message);
}