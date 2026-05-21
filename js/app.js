const expenseForm =
document.getElementById("expenseForm");

const budgetForm =
document.getElementById("budgetForm");

const expenseList =
document.getElementById("expenseList");

const budgetAmount =
document.getElementById("budgetAmount");

const expenseAmount =
document.getElementById("expenseAmount");

const remainingAmount =
document.getElementById("remainingAmount");

let expenses =
JSON.parse(localStorage.getItem("expenses"))
|| [];

let budget =
localStorage.getItem("budget") || 0;

budgetAmount.innerText = `₹${budget}`;

function renderExpenses(){

expenseList.innerHTML = "";

let totalExpenses = 0;

expenses.forEach((expense,index)=>{

totalExpenses += Number(expense.amount);

const div =
document.createElement("div");

div.classList.add("expense-item");

div.innerHTML = `

<div>

<h3>${expense.title}</h3>

<p>
${expense.category}
</p>

</div>

<div class="expense-actions">

<span>
₹${expense.amount}
</span>

<button
class="edit-btn"
onclick="editExpense(${index})">

Edit

</button>

<button
class="delete-btn"
onclick="deleteExpense(${index})">

Delete

</button>

</div>

`;

expenseList.appendChild(div);

});

expenseAmount.innerText =
`₹${totalExpenses}`;

remainingAmount.innerText =
`₹${budget-totalExpenses}`;

localStorage.setItem(
"expenses",
JSON.stringify(expenses)
);

}

budgetForm.addEventListener("submit",(e)=>{

e.preventDefault();

budget =
document.getElementById("budgetInput").value;

localStorage.setItem(
"budget",
budget
);

budgetAmount.innerText =
`₹${budget}`;

renderExpenses();

budgetForm.reset();

});

expenseForm.addEventListener("submit",(e)=>{

e.preventDefault();

const expense = {

title:
document.getElementById("title").value,

amount:
document.getElementById("amount").value,

category:
document.getElementById("category").value

};

expenses.push(expense);

renderExpenses();

expenseForm.reset();

});

function deleteExpense(index){

expenses.splice(index,1);

renderExpenses();

}

function editExpense(index){

document.getElementById("title").value =
expenses[index].title;

document.getElementById("amount").value =
expenses[index].amount;

document.getElementById("category").value =
expenses[index].category;

expenses.splice(index,1);

renderExpenses();

}

renderExpenses();