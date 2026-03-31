let total=0;
const movie = document.getElementById("expenseName");
const amount = document.getElementById("expenseAmount");
const inputexpenese=document.getElementById("addExpense");
const totalPrice = document.getElementById("totalaAmount");
const expeitem=document.getElementById("expenseList");
inputexpenese.onclick=function(){
    const name = movie.value.trim();
    const amountt=parseFloat(amount.value);
     if (name === "" || isNaN(amountt) || amountt <= 0) {
       alert("Please enter a valid name and amount!");
       return;
     }
    const expense=document.createElement("div");
    expense.className="expense-item";

    const expenstext=document.createElement("span");
    expenstext.textContent=`${name} - $${amountt.toFixed(2)}`;
    
    const buttons=document.createElement("button");
    buttons.textContent="delete";
    buttons.className = "delete-btn";

    buttons.onclick=function(){
        expeitem.removeChild(expense);
        total-=amountt;
        totalPrice.textContent = `$${total.toFixed(2)}`;
    }
    expense.appendChild(expenstext);
    expense.appendChild(buttons);
    expeitem.appendChild(expense);

    total+=price;
    totalPrice.textContent = `$${total.toFixed(2)}`;
    movie.value = "";
    amount.value = "";
}