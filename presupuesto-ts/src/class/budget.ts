import { Expenses } from "./expenses";



export class Budget {

    private budgetTotal: number;
    private expensesTotal: number;
    private objExpenses: Expenses[];

    constructor(budget : number){
        this.budgetTotal = budget;
        this.expensesTotal = budget;
        this.objExpenses  = [];
    }

    getBudgetTotal(){

        return this.budgetTotal;
    }

    getExpensesTotal(){

        return this.expensesTotal;
    }

    getObjExpenses(){

        return this.objExpenses;
    }

    setObjExpenses(expense : Expenses){
        this.objExpenses  = [...this.objExpenses, expense];
        this.updataExpensesTotal();
    }

    updataExpensesTotal(){
        const newExpensesTotal = this.objExpenses.reduce((total, actual) => total + actual.getQuantity(),0 );

        this.expensesTotal = this.budgetTotal - newExpensesTotal;

    }


    deleteExpense(id : number){
        this.objExpenses  = this.objExpenses.filter((item) => item.getId() !== id);
        this.updataExpensesTotal();
    }


}