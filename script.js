var totalexpense = 0;
var totalincome = 0;
var totalreturn = 0;

document.getElementById('Expense').innerHTML = totalexpense;
document.getElementById('income').innerHTML = totalincome;
document.getElementById('return').innerHTML = totalreturn;

var activitylist = [];
var amountlist = [];

function display() {
   var activity = document.getElementById('Activity').value;
   var amount = parseFloat(document.getElementById('amount').value);
   var chosen = document.getElementById('selected').value;

   activitylist.push({ item: activity, amount: amount, selected: chosen });

   if (chosen === "Expense") {
      totalexpense += amount;
   } else if (chosen === "income") {
      totalincome += amount;
   }
   totalreturn = totalincome - totalexpense;

   document.getElementById('income').innerHTML = totalincome;
   document.getElementById('Expense').innerHTML = totalexpense;
   document.getElementById('return').innerHTML = totalreturn;



   let table = document.getElementById('budget-table');
   let newRow = document.createElement("tr");
   table.appendChild(newRow);;
   newRow.innerHTML = `
      <td>${chosen}</td>
      <td>R${amount}</td>
      <td>${activity}</td>
      `;

}