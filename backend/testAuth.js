const axios = require("axios");

async function test() {

try {

const response = await axios.post(
"http://4.224.186.213/evaluation-service/auth",

{

email: "ahanabhagwani45@gmail.com",

name: "ahana bhagwani",

rollNo: "2315000167",

accessCode: "RPsgYt",

clientID: "3929543d-cb09-43c9-8ec1-a617cbf41fcf",

clientSecret: "DVZTQhKCJDEmBWft"

}

);

console.log(response.data);

}

catch(error){

console.log(
error.response?.data ||
error.message
);

}

}

test();