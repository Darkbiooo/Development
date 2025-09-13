const atm = function (initialBalance) {
  let balance = initialBalance;
  function withdraw(amount) {
    if (amount > balance) {
      console.log("Insufficient funds");
    } else {
      return (balance -= amount);
    }
  }
  return { withdraw };
};

let Aditya = atm(100000);
console.log(Aditya.withdraw(5000)); // 95000
console.log(Aditya.withdraw(20000)); // 75000
console.log(Aditya.withdraw(80000)); // Insufficient funds
