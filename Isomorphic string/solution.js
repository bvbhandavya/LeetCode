/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function(s, t) {

    /*
     - check the length. if not same return false
     - Use hash map.
     - Iterate over s. create hash with key being s[i] and value being t[i]
    - In every iteration, check if key exists.
    - if yes, value of t[i] must be same. if not same, return false and break the loop
    */

    if(s.length!==t.length) return false;

    let hash = new Map();
    for(let i=0;i<s.length;i++){
        if(hash.has(s[i])){
            if(t[i]!==hash.get(s[i]))
                return false
        }
        else{
            if([...hash.values()].includes(t[i])) return false;
            hash.set(s[i],t[i])
        }
    }

    return true;
    
};