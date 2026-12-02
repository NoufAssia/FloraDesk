// save data in localstorage

export function saveData(plants){
    localStorage.setItem("Data", JSON.stringify(plants));
}


// get data from localstorage

let key = "plants";

export function getData(){
const saved = localStorage.getItem(key);

if(!saved){
    return null;
}

try{
    const data = JSON.parse(key);
    return data;
}
catch{
    return null;
}
}