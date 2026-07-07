let arraynum = [];

function AverageArray(arraynum) {
    let sum = 0;
    let count = 0;
    for (const element of arraynum) {
        if (element % 3 === 0) {
        sum += element;
            count++
        } else {
            sum += 0;
            count += 0;
        }
    }
    console.log(sum);
    document.getElementById("showing_sum").innerHTML = `
                Array Average of number divide by 3: ${sum / count}
            `
}

function addingArray() {
    let element = Number(document.getElementById("element").value);
    arraynum.push(element);
    if (element % 3 === 0) {
    document.getElementById("showing_array").innerHTML +=
        `<span> ${element}  </span>`;
    }
}


let listLength = 50;
document.getElementById("showing_array").innerHTML = "Array of number divided by 3: "
document.getElementById("esubmit").onclick = function () {
    addingArray(arraynum);
    AverageArray(arraynum);
    if (arraynum.length == listLength) {
        document.getElementById("esubmit").disabled = true;
    }
}
