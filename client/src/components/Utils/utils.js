// utils.js
import { ethiopianMonths } from "./constants";

export const calculateEthiopianDay = (year, month, day) => {
  const isEthiopianLeapYear = (year) => year % 4 === 3;
  const daysInEthiopianMonth = month === 13 
    ? (isEthiopianLeapYear(year) ? 6 : 5)
    : 30;

  if (day < 1 || day > daysInEthiopianMonth) return null;

  return {
    year,
    month: ethiopianMonths[month - 1],
    day,
  };
};

export const getReferenceEthiopianYear = () => {
  const today = new Date();
  const gregorianYear = today.getFullYear();
  const gregorianMonth = today.getMonth() + 1;
  const gregorianDay = today.getDate();

  if (
    gregorianMonth < 9 || 
    (gregorianMonth === 9 && gregorianDay < 11) || 
    (gregorianMonth === 9 && gregorianDay === 11 && isGregorianLeapYear(gregorianYear))
  ) {
    return gregorianYear - 8;
  }
  return gregorianYear - 7;
};

export const isGregorianLeapYear = (year) => {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
};

export const calculateStartDayOfWeek = (year, month) => {
  const referenceYear = getReferenceEthiopianYear();
  const referenceStartDay = 2;
  let totalDays = 0;

  for (let i = 0; i < Math.abs(year - referenceYear); i++) {
    const currentYear = year > referenceYear ? referenceYear + i : referenceYear - i - 1;
    totalDays += isEthiopianLeapYear(currentYear) ? 366 : 365;
  }

  totalDays *= year < referenceYear ? -1 : 1;
  const meskerem1StartDay = (referenceStartDay + totalDays) % 7;
  const correctedMeskerem1StartDay = meskerem1StartDay < 0 ? meskerem1StartDay + 7 : meskerem1StartDay;
  const daysSinceMeskerem1 = (month - 1) * 30 + (month > 13 ? (isEthiopianLeapYear(year) ? 6 : 5) : 0);
  const startDay = (correctedMeskerem1StartDay + daysSinceMeskerem1) % 7;

  return startDay;
};

export const isEthiopianLeapYear = (year) => year % 4 === 3;