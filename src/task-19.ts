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
const fetchUser = async (userId: number): Promise<User> => {
	const response = await axios.get<User>(
		`https://jsonplaceholder.typicode.com/users/${userId}`
	);
	return response.data;
};

const getUserName = async (id: number) => {
	const user = await fetchUser(id);
	console.log(user.name);
};

getUserName(1);
