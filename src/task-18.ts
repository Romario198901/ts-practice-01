import axios from "axios";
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
	const response = await axios.get<User[]>(
		"https://jsonplaceholder.typicode.com/users"
	);
	return response.data;
};

const getUsers = async () => {
	const users = await fetchUsers();
	console.log(users);
};

getUsers();
