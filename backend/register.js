const axios = require("axios");

async function register(){

try{

const response =
await axios.post(

"http://4.224.186.213/evaluation-service/register",

{

email:"ahanabhagwani45@gmail.com",

name:"AHANA BHAGWANI",

rollNo:"2315000167",

accessCode:"RPsgYt",

githubUsername:"ahanabhagwani25",

mobileNo:"8433429656"

}

);

console.log(
response.data
);

}

catch(error){

console.log(
error.response?.data
||
error.message
);

}

}

register();