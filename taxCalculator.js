
/**
 * @param {number[][]} brackets
 * @param {number} income
 * @return {number}
 */
var calculateTax = function(brackets, income) {
    //pseduocode
    /**
        let tax = 0
        let amountToTax = 0
        if index==0{
                amountToTax = item[0]<income?item[0]:income 
        }
        else{
            amountToTax = (item[0]-brackets[index-1][0])<income?item[0]-brackets
        }
         tax+=amountToTax*(item[1]/100)
            income-=amountToTax
     */
     let tax=0;
     brackets.forEach((item,index)=>{
        if(income>0){
            let amountToTax=0;
            if (index==0){
                    amountToTax = item[0]<income?item[0]:income 
            }
            else{
                amountToTax = (item[0]-brackets[index-1][0])<income?item[0]-brackets[index-1][0]:income
            }
            tax+=amountToTax*(item[1]/100)
            income-=amountToTax
        }
        
     })
     return tax
};
