const axios =
require("axios");

const {
getToken
}
=
require(
"./authService"
);

async function fetchNotifications(){

try{

const token =
await getToken();

const response =
await axios.get(

"http://4.224.186.213/evaluation-service/notifications",

{

headers:{

Authorization:
`Bearer ${token}`

}

}

);

return (
response.data.notifications
);

}

catch(error){

console.log(
error.response?.data
||
error.message
);

return [];

}

}

module.exports={
fetchNotifications
};