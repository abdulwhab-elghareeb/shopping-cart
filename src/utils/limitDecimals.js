export default function limitDecimals(number, decimalLimit = 3) {
  let limit = 10 ** decimalLimit;
  return Math.round(number * limit) / limit;
}
