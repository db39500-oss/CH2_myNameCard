console.log(getBaseFee(17));
// console.log(getBaseFee(30));

function getBaseFee(age) {
  if (Number.isNaN(age)) {
    return null;
  } else if (age >= 65) {
    return 30000;
  } else if (age >= 20) {
    return 60000;
  } else {
    return 40000;
  }
}

function getWeekend(day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
}

function applyDiscount(fee, isMember, hasCoupon = false) {
  if (isMember === true && hasCoupon === true) {
    return Math.round(fee * 0.9) - 5000;
  } else if (isMember === true) {
    return Math.round(fee * 0.9);
  } else {
    return fee;
  }
}

function calcFee(ageText, day, isMember, hasCoupon = false) {
  const age = Number(ageText);
  const BaseFee = getBaseFee(age);
  if (BaseFee === null) {
    return null;
  }

  const thatday = getWeekend(day);
  const feeWeekend = BaseFee + thatday;

  const total = applyDiscount(feeWeekend, isMember, hasCoupon);

  return total;
}

const name = "정우주";

// console.log(getWeekend("토"));
// console.log(getWeekend("금"));
// console.log(applyDiscount(50000, true, true));
// console.log(applyDiscount(50000, false, false));
console.log(calcFee("17", "토", true, true));
console.log(calcFee("abc", "토", true, true));
console.log(calcFee("30", "금", true, false));
console.log(calcFee("18", "금", true));
console.log(
  calcFee("abc", "월", false, false) ?? `${name}: 나이를 확인해 주세요`,
);

const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
];
