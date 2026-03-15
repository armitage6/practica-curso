import React, { useState, useEffect } from 'react'
import { BudgetUI } from './componets/Budget'
import { Budget } from './class/budget';
import { Expenses } from './class/expenses';


function App() {
  const [budget, setBudget] = useState<Budget | null>(null);


  const [quantity, setQuantity] = useState(0);
  const [alert, setAlert] = useState(false);

  const [nameInput, setNameInput] = useState('');
  const [quantityInput, setQuantityInput] = useState('');

  const createBudger = (budget : number) => {

    const newBudget = new Budget(budget);
    setBudget(newBudget);
  }

  useEffect(() => {
   
    const budgetPrompt = prompt('¿Cuánto es tu Presupuesto?');
    const budgetValue = Number(budgetPrompt)

    if(budgetPrompt === '' || budgetPrompt === null || isNaN(budgetValue) || budgetValue <= 0){
      
      window.location.reload();
      
    }

    createBudger(budgetValue);
    setQuantity(budgetValue);

  }, []);
  useEffect(() => {
   
    

  }, [budget]);


  const hanldedSubmit = (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault();

    if(nameInput === '' || quantityInput === ''){
      setAlert(true);
      return
    }
    
    if(Number(quantityInput) <= 0){
      setAlert(true);
      return
    }


    const expenses = new Expenses(nameInput, Number(quantityInput), Date.now());

    setBudget((prevBudget) => {
    if (!prevBudget) return null;
    
    const newBudget = new Budget(prevBudget.getBudgetTotal());
   
     prevBudget.getObjExpenses().forEach((item) => {
      newBudget.setObjExpenses(item);
     })

     newBudget.setObjExpenses(expenses);

     return newBudget;
    });


    

  }

  const deleteExpense = (id : number) => {

    setBudget((item ) => {
      if (!item) return null;

      const newBudget = new Budget(item.getBudgetTotal());

      item.getObjExpenses().forEach((item) => {
        newBudget.setObjExpenses(item);
      })

      newBudget.deleteExpense(id);


      return newBudget
    })

  }


  const updateBackGround = () :string =>{

     if (!budget) return "succes";

    if((budget!.getBudgetTotal() / 4) > budget!.getExpensesTotal()){
      return 'danger';
    }else if((budget!.getBudgetTotal() / 2) > budget!.getExpensesTotal()){
      return 'attention';
    }
    else{
      return 'succes';
    }




  }


  return (
    <>
      <h1 className="text-center text-margin-top">Gasto Semanal</h1>
    <BudgetUI
    budget={budget}
    quantity={quantity}
    nameInput={nameInput}
    quantityInput={quantityInput}
    setNameInput={setNameInput}
    setQuantityInput={setQuantityInput}
    hanldedSubmit={hanldedSubmit}
    deleteExpense={deleteExpense}
    updateBackGround={updateBackGround}
    />
    </>
  )
}

export default App
