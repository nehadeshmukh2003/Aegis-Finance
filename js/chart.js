const ctx =
document.getElementById('expenseChart');

new Chart(ctx, {

type: 'doughnut',

data: {

labels: [
'Food',
'Travel',
'Shopping',
'Bills'
],

datasets: [{

label: 'Expenses',

data: [
5000,
3000,
4000,
2000
],

backgroundColor:[
'#00d2ff',
'#22c55e',
'#f59e0b',
'#ef4444'
]

}]
},

options:{

responsive:true

}

});