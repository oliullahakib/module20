function longestWord(string){
    let str = string.split(' ');
    let longest = '';
    for (const word of str) {
        // console.log(word.length);
        
        if(word.length > longest.length){
            longest = word;
        }
        
    }
    return longest
}

let sentence = 'I am learning Programming to become a programmer';
console.log(longestWord(sentence));

let name = "akib"
name = 'sakib';
console.log(name);
