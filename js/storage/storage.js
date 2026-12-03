// save data in localstorage
 let key = "plants";
 
export function saveData(plants){
    localStorage.setItem(key, JSON.stringify(plants));
}


// get data from localstorage



export function getData(){
const saved = localStorage.getItem(key);

if(!saved){
    return null;
}

try{
    const data = JSON.parse(saved);
    return data;
}
catch{
    return null;
}
}