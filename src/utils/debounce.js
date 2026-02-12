// src/utils/debounce.js
const debounce = (func, delay) => {
  let timeout;
  return function executed(...args) {
    const context = this;
    const later = () => {
      timeout = null;
      func.apply(context, args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, delay);
  };
};

export default debounce;