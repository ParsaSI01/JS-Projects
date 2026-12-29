const shoppingList = [];

while (true) {
    const item = window.prompt('Enter An Item: ');

    if (item === null) {
        break;
    }

    shoppingList.push(item);

    if (!window.confirm('Would You Like To Add Another Item? ')) {
        break;
    }
}

console.log(shoppingList);
window.alert(shoppingList.join(', '));
