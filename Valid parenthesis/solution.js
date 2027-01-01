/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {

    let stack=[]
    let top=-1;

    let hash = {
        ')':'(',
        ']':'[',
        '}':'{'
    }

    for(let i=0;i<s.length;i++){
        if(!hash[s[i]])
            stack.push(s[i])
        else{
            if(stack.pop()!== hash[s[i]])
                return false
        }

    
    }
    if(stack.length===0)
        return true
    else 
        return false;
    
};