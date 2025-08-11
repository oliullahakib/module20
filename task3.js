function countVowel(string){
    let str = string.slice('')
    let count=0;
    for (const element of str) {    
        if(element === 'a' || element ==='e' || element==='i' || element==='o' ||element==='u'){
            count++
        }
    }
    return count
}

let str = 'aeiou'
console.log(countVowel(str));
