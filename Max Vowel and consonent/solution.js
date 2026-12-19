/**
 * @param {string} s
 * @return {number}
 */
var maxFreqSum = function(s) {
    let vowelHash={};
    let consonentHash = {}

    let vowelMax=0;
    let consonentMax=0;
    for(let i=0;i<s.length;i++){
        if(s[i]=='a' || s[i]==='e' || s[i]==='i' || s[i]==='o' || s[i]==='u'){
            if(vowelHash[s[i]])
                vowelHash[s[i]]++;
            else
                vowelHash[s[i]]=1;

            if(vowelHash[s[i]]>vowelMax)
                vowelMax = vowelHash[s[i]]
        }
        else{
            if(consonentHash[s[i]])
                consonentHash[s[i]]++;
            else
                consonentHash[s[i]]=1;

            if(consonentHash[s[i]]>consonentMax)
                consonentMax = consonentHash[s[i]]
        } 
    }

    return vowelMax+consonentMax
};