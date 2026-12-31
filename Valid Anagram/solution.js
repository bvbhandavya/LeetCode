/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {

    if(s.length!==t.length) return false;

    let hash = {};
    let ans = true;

    for(let i=0;i<s.length;i++){
        if(hash[s[i]]){
            hash[s[i]]++;
        }
        else
            hash[s[i]]=1;

        if(hash[t[i]]==undefined){
            hash[t[i]]=-1
        }
        else 
            hash[t[i]]-=1
    }

    for(let i=0;i<Object.values(hash).length;i++){
        if(Object.values(hash)[i]>0){
            ans=false;
            break;
        }
    }
   

    return ans
    
};