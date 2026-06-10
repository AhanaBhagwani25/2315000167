const {
fetchNotifications
}
=
require(
"./notificationService"
);

const priority = {

Placement:3,

Result:2,

Event:1

};

async function run(){

const notifications =

await fetchNotifications();

const top10 =

notifications

.sort((a,b)=>{

if(

priority[b.Type]
!==

priority[a.Type]

){

return (

priority[b.Type]

-

priority[a.Type]

);

}

return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(
      0,
      10
    );

console.log(
"\nTOP 10 PRIORITY NOTIFICATIONS\n"
);

console.table(
top10
);

}

run();