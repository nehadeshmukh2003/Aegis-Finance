function downloadCSV(){

let csv = "Title,Amount\n";

const expenses =
JSON.parse(localStorage.getItem("expenses")) || [];

expenses.forEach(expense=>{

csv += `${expense.title},${expense.amount}\n`;

});

const blob =
new Blob([csv],{type:'text/csv'});

const a =
document.createElement("a");

a.href = URL.createObjectURL(blob);

a.download = "expenses.csv";

a.click();

}