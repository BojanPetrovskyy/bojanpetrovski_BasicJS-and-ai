let balance = 25800;

function withdraw(amount) {
    if (amount > balance) {
        return "Not enough money.";
    }
//     } else { - ova e zakomentirano bidejki else-ot e redundant tuka, sekako if zavrsuva so return, vleguvame vo if ako e false, taka da nemame potreba od else (polish tip from mentor)
//         balance -= amount;
//         return "Withdrawn: " + amount + ", money left:" + balance;
//     }
// }
    balance -= amount;
    return "Withdrawn: " + amount + ", money left:" + balance;
    
}

let keepGoing = true;

while (keepGoing) {

    let amount;
    let valid = false;

    while (!valid) {
        let input = prompt(`Your balance is ${balance}. How much money do you want to withdraw? (increments of 500 only!)`);

        if (input === null) {
            alert("Withdraw canceled!");
            keepGoing = false;
            break;
        }

        amount = Number(input);

        if (isNaN(amount) || amount <= 0) {
            alert("Please enter a valid number.");
        } else if (amount % 500 !== 0) {
            alert("You can only withdraw: 500, 1000, 1500, 2000...");
        } else {
            valid = true;
            alert(withdraw(amount));
        }
    }
    if (keepGoing) {
        keepGoing = confirm("Do you want to make another withdrawal?");
    }
}

alert("Thank you for using the ATM. Balance: " + balance);