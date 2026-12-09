let numberBox = document.querySelector("#numberBox");
const minus = document.querySelector("#minus");
const plus = document.querySelector("#plus");
const reset = document.querySelector("#reset");

let my_number = 0;

plus.addEventListener('click', function () {

    // my_number = my_number + 1; //or my_number++;
    let existing_number = numberBox.value; 
    my_number = existing_number; 
    my_number++;
    numberBox.value = my_number;
});

//basically same as above function
minus.addEventListener('click', () => {
    // my_number = my_number - 1; //or my_number--; 
    let existing_number = numberBox.value; 
    my_number = existing_number; 
    my_number--; 
    numberBox.value = my_number; 
});

reset.addEventListener('click', function () {
    my_number = 0; 
    numberBox.value = my_number; 
});