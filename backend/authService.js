const axios = require("axios");

async function getToken(){

try{

const response =
await axios.post(

"http://4.224.186.213/evaluation-service/auth",

{

email:"ahanabhagwani45@gmail.com",

name:"AHANA BHAGWANI",

rollNo:"2315000167",

accessCode:"RPsgYt",

clientID:"3929543d-cb09-43c9-8ec1-a617cbf41fcf",

clientSecret:"DVZTQhKCJDEmBWft"

}

);

return response.data.access_token;

}

catch(error){

console.log(
error.response?.data
||
error.message
);

return null;

}

}

module.exports={
getToken
};