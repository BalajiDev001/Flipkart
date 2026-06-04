async function fapi(){
   
    let res=await  fetch("https://dummyjson.com/users");
    let data = await res.json();
    console.log(data.users[0].firstName);
    console.log(data.users[0].password);
    console.log(data.users[0].hair.color);
    console.log(data.users[9].hair.color);
    // console.log(data.users);
    
}

fapi();