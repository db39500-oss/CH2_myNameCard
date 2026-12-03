// 호이스팅(Hoisting)

// 변수사용
// 함수호출
// 변수선언
// 함수선언

console.log(a);

// 함수 Function

var a = "전역변수";
// 2. let / const : 호이스팅은 되지만 초기화가 안된다  그래서 오류발생
let bb = 20;
console.log(bb); // Error

// 3. function : 함수 전체가 호이스팅 된다. 정상 실행
getData();
function getData() {
  console.log("Data...");
}

// 4. Arrow Function : Hoisting 불가 (위에 호출먼저하면(login()이 const 위로) F5누르면 오류뜸)
const login = () => {
  console.log("로그인 성공");
};
login();

/** 
 function 함수명 (파라메터명, ...) {
 
    return 반환값;
 }
 */
function getWeatherData() {
  const b = "오늘 날씨";

  console.log(a);
  // console.log(b);
  if (true) {
    const c = "if문 내에서 선언된 변수";
    console.log(b);
    console.log(c);
  }
}
getWeatherData();

console.clear();

// 함수 파라메터
function add(a, b) {
  let sum = a + b;
  return sum; // return a + b;
}

let result = add(10, 20);
console.log(result);

console.log(add(5, 2));

// 함수 표현식
const sub = function (a, b) {
  return a - b;
};
console.log("뺄셈 연산 : 함수표현식", sub(10, 5));

console.clear();

// 화살표 함수
const mul = (a, b) => a * b;

console.log(mul(5, 5));

console.clear();

// 기본값

function loginWithID(userID = "방문자") {
  console.log(userID, "로그인 성공했습니다.");
}
loginWithID("zack");
loginWithID();

console.clear();

function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}
// 널 병합 연산자 ??
// () ?? () 왼쪽이 null 이면 오른쪽을 반환
console.log(divide(10, 2) ?? "0으로 나눌 수 없습니다.");

console.clear();

// ==========================================================
// 콜백 함수 (Callback Function)
// 함수를 파라메터로 전달

function repeat(time, action) {
  for (let i = 0; i < time; i++) {
    action(i);
  }
}

// repeat(5, 함수)
repeat(5, (n) => console.log(`${n}번째 실행`));

// function actionFunc(n) {
//   console.log(`${n}번째 실행`);
// }

// repeat(10, actionFunc);
// // actionFunc(10); // 테스트용

console.clear();

// -===========================
const fruits = ["사과", "바나나"];
console.log(fruits);

fruits.push("포도"); // Array 에 마지막에 추가
console.log(fruits);
fruits.unshift("딸기"); // Array 맨 앞에 추가
console.log(fruits);
console.log(fruits.length, fruits[2], fruits.at(-1));

// indexOf("검색할 값") 없는 경우 -1이 리턴된다
console.log(fruits.indexOf("사과"));
console.log(fruits.indexOf("망고"));
console.log(fruits.includes("포도"));
console.log(fruits.includes("망고"));

// slice(from, to) : 특정 영역을 짤라서 새로운 배열로 반환
const copyArray = fruits.slice(1, 3);
console.log(copyArray);

console.clear();
// ================================
// 객체
const user = {
  name: "진유석",
  age: 32,
  skills: ["HTML", "Javascript", "DB"],
};

// 객체(object) -> JSON 문자열 변경 : stringity (직렬화 Serialize)
const jsonStr = JSON.stringify(user); // JSON 파일로 바꿔주겠다라는 뜻
console.log(jsonStr);

// JSON 문자열을 => 객체(object) : parse (역직렬화 deserialize)
const backObj = JSON.parse(jsonStr);
console.log(backObj.name, backObj.age, backObj.skills[1]);

return;
console.log(user.name, user.age, user.skills[0]);

// 없는 키 추가
user.email = "db39500@gmail.com"; // 추가
user.age = 33; // 수정
delete user.email; // 삭제

user.skills.push("TS"); // 객체의 배열속성에 추가

console.log(user.skills[3]);
console.log(user.skills);

console.clear();

const products = [
  { name: "키보드", price: 3000, stock: 3 },
  { name: "마우스", price: 5000, stock: 0 },
  { name: "모니터", price: 12000, stock: 10 },
];

let total = 0;
const soldOut = [];

for (const p of products) {
  total += p.price * p.stock;
  if (p.stock === 0) {
    soldOut.push(p.name);
  }
}

console.log(`재고 금액 합계: ${total.toLocaleString()}원`);
console.log(`품절 상품 : ${soldOut}`);

// JSON 문법으로 해보기
