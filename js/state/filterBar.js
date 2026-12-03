

const filterBar = document.querySelector("#filter-bar");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const filters = document.querySelector("#filters");
const addBTn = document.querySelector("#ajouter");

export function custom(e){
    const target = e.target;

    if(target.type === 'input')
    {
        if(target.closest(search)) {
            fSearch(target.value)
        }
        return;
    }

    if(target.type === "click")
    {
        if(target.closest(category)) {
            fCategory(target.value);
        }
        else if(target.closest(filters)) {
            fFilters(target.value);
        }
        else if(target.closest(addBTn)) {
            fAjouter(target.value);
        }
    }

}

filterBar.addEventListener("input", custom);
filterBar.addEventListener("click", custom);


