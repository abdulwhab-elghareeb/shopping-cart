export default function curry(f) {
  return function (arg1) {
    return function (arg2) {
      return f(arg1, arg2);
    };
  };
}
