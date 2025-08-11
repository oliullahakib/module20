function check(parameter){
    // console.log(typeof parameter);
    
    if(typeof parameter === 'undefined'){
        return true
    } else{
        return false
    }
}
console.log(check());
