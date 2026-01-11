interface Container<T> {
	items: T[];
	addItem: (item: T) => void;
	getItem: (index: number) => T;
}

const numberContainer: Container<number> = {
	items: [1, 2, 3, 4, 5],
	addItem(item) {
		this.items.push(item);
	},
	getItem(index) {
		return this.items[index];
	},
};
numberContainer.addItem(25);

console.log(numberContainer.getItem(4));

console.log(numberContainer.items);

const stringContainer: Container<string> = {
	items: ["Die", "Der", "Das", "Was", "Who"],
	addItem(item) {
		this.items.push(item);
	},
	getItem(index) {
		return this.items[index];
	},
};
stringContainer.addItem("Whu");

console.log(stringContainer.getItem(4));

console.log(stringContainer.items);

function getLastElement<T>(container: Container<T>): T {
	return container.items[container.items.length - 1];
}

console.log(getLastElement(numberContainer));
console.log(getLastElement(stringContainer));
