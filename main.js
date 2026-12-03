// console.log("Hello, World!");
// console.log(1 + 20);
// console.log([1, 2, 3]);
// console.table([
//   { 과목: "HTML", 점수: 90 },
//   { 과목: "PYTHON", 점수: 80 },
//   { 과목: "DB", 점수: 96 },
// ]);

//
/**
 *
 */

// const name = "김칸트"; // 상수
// let score = 80; // 변수

// // var age = 30;           // 현재는 사용하지 않는 문법

// score = score + 15;

// console.log(score);

// name = "진유석";

// 자료형

let age = 3;

console.log(typeof 20);
console.log(typeof "hello");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof age);
console.log(typeof null); // null은 원시값, 초기 버그
console.log(typeof 10n); // bigint
console.log(typeof [1, 2, 3]); // 배열인데 array 오브젝트임
console.log(typeof { a: 1 }); // 딕셔너리도 object

console.clear(); // 위에는 정리하겠다는 뜻
let course = "수영기초";
const week = 3;
console.log("강좌: " + course);
console.log(`강좌: ${course}, ${week}주`);

course = "Tennis Basic";
console.log(
  course.length,
  course.toUpperCase(),
  course.toLowerCase(),
  course.includes("Basic"),
);

console.log("3" + 4);
console.log("3" * 4);

console.clear();

// 연산자
console.log(1 == "1"); // "1" 숫자로 형을 변환한 후에 비교연산해서 True값이 나옴
console.log(1 === "1"); // 자료형까지 비교 (이 연산자만 사용한다.)

// false => 0
console.log(0 == false); // true
console.log(0 === false); // false

// 나머지 연산(Moduler) %
console.log(10 % 3); // 1

// 거듭제곱
console.log(2 ** 10); // 1024

// zero div
console.log(10 / 0); // Infinity

console.clear();

// 조건문
const score2 = 87;

let grade;

if (score2 >= 90) {
  grade = "A";
} else if (score2 >= 80) {
  grade = "B";
} else {
  grade = "C";
}
console.log(grade); // ()점은 ()등급

console.log(`${score2}점은 ${grade}등급이다`);

console.clear();
// switch

const day = "화";

switch (day) {
  //   case "월":
  //     console.log("주말이 아닙니다.");
  //     break;

  //   case "화":
  //     console.log("주말이 아닙니다.");
  //     break;

  case "토":
  case "일":
    console.log("주말입니다.");
    break;
  default:
    console.log("평일");
}

console.clear();

// 삼항 연산자
const age2 = 18;

const label = age2 >= 20 ? "성인" : "미성년";
console.log(label);

// 논리 연산자
const isMember = true,
  hasCoupon = false; // 둘이 불리언 타입으로 넣었음

console.log(isMember && hasCoupon); // False  AND 조건이기때문에
console.log(isMember || hasCoupon); // true  OR 조건이기때문에
console.log(!isMember); // NOT False <>

console.clear();

// 반복문
/**
for (초기시작값; 반복종료조건; 증감값){
    // 반복 로직
}
*/

let a = 1;
// a++;  // a라는 변수에다가 +1 을 하겠다
// ++a;  // a = a + 1; 증가한 후에 a라는 변수를 사용
console.log(a++); // 1
console.log(a); // 2

let b = 1;
console.log(++b); // 2
console.log(b); // 2

let c = 1;
console.log(++c); // 2
console.log(--c); // 1

console.clear();

// i : 0, 1, 2, 3 , 4
// 5회 반복
for (let i = 0; i < 5; i++) {
  console.log(`${i + 1} 번째 반복`);
}

console.clear();

// while (조건) <= 조건이 true 인 동안 계속 반복
let amount = 1000;
let months = 0;

while (amount < 10000) {
  amount = amount * 1.1;
  months++;

  if (months === 12) break;
}

console.log(`${months}개월 뒤에 ${Math.round(amount)}원이 됩니다.`);

console.clear();

// 배열에서 값을 하나씩
const fruits = ["사과", "바나나", "귤"];
for (const fruit of fruits) {
  console.log(fruit);
}

const score3 = [72, 95, 88, 64, 91];
let sum = 0;
let max = score3[0]; // 초기값은 72

for (const s of score3) {
  sum += s; // sum = sum + s
  if (s > max) {
    max = s;
  }

  // if (s > max); max = s; 조건이 하나면 한줄로 써도됨
}

// 평균(), 최고()
console.log(`평균은 ${sum / score3.length}, 최고 높은 수는 ${max}입니다`);

console.clear();

// break, continue
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue; // 짝수는 건너뛴다.

  //   if (i === 7) break; // 7은 찍히지않고 1, 3 , 5 가 뜬다
  if (i > 7) break;

  console.log(i);
}

console.clear();

// 구구단 for 2번 반복 1단~9단
for (let i = 1; i < 10; i++) {
  let line = "";
  for (let j = 1; j < 10; j++) {
    line += `${i} x ${j} = ${i * j}\n`;
  }
  console.log(line);
}
