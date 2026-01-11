function sendDoneStatus(callback: (str: string) => void): void {
	callback("done");
}
function callback(str: string): void {
	console.log(str);
}
sendDoneStatus(callback);
