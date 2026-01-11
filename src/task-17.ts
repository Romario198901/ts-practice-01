interface User {
	id: number;
	name: string;
	username: string;
	email: string;
	address: Address;
}
interface Address {
	street: string;
	suite: string;
	city: string;
	zipcode: string;
	geo: Geo;
}
interface Geo {
	lat: number;
	lng: number;
}
const fetchUsers = async (): Promise<User[]> => {
	const response = await fetch("https://jsonplaceholder.typicode.com/users");
	const data: User[] = await response.json();
	return data;
};

fetchUsers().then((users) => console.log(users));
