import http from "node:http";
import { json } from "node:stream/consumers";

const users = [
  { name: "eyad", age: 25 },
  { name: "ahmed", age: 18 },
  { name: "karim", age: 20 },

];

const server = http.createServer((req, res) => {
  const method = req.method;
  const url= req.url;
  
  // create user
  if (method === "POST" && url === "/users") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const data = JSON.parse(body);

      users.push(data);
      res.writeHead(201, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "User created", user: data }));
    });
    return;
  } 
  // get all users
  else if (method === "GET" && url === "/users") {
    res.writeHead(200, { "content-type": "application/json" });
    res.write(JSON.stringify(users));
  } 
  // get a single user by name


  else if (method === "GET" && url.startsWith("/users/")) {

    // /users/eyad
    //   0      1
    /// ["", "eyad"]

    const userName = url.split("/users/")[1]

    const user = users.find(u => u.name === userName)

    if (user) {
      res.writeHead(200, { "content-type": "application/json" });
      res.write(JSON.stringify(user));
    } else {
      res.writeHead(404, { "content-type": "application/json" });
      res.write(JSON.stringify({error: `user ${userName} not found`}));
    }
    return;

  }


  //UpData using  put Method;


  else if(method === "PUT" && url.startsWith("/users/")){
    const userName=url.split("/users/")[1];
    let body = "";
    req.on("data",(chunk)=>{
      body +=chunk;
    });
    req.on("end",()=>{
      const data =JSON.parse(body);
      const userIndex=users.findIndex((u)=>u.name === userName);
      if(userIndex == -1){
         res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: `User : ${userName} Not Found` }));
      }else{
        
        res.writeHead(200,{"content-type" : "application/json"});
        res.end(JSON.stringify({ message: "User Updated", user: users[userIndex] }));
        users[userIndex]={
          name:data.name || userName,
          age : data.age,

        }
        
      };
    });
    return;
  }

  //upData using Patch Method

  else if(method === "PATCH" && url.startsWith("/users/")){
    const userName=url.split("/users/")[1];
    let body="";

    req.on("data",(chunk)=>{
      body +=chunk;
    });

    req.on("end",()=>{
      const data=JSON.parse(body);
      const userIndex=users.findIndex((u)=>u.name === userName);
      if(userIndex === -1){
        
         res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: `User : ${userName} Not Found` }));
      
      }else{
        users[userIndex]={
          ...users[userIndex],
          ...data,
        }
        res.writeHead(200,{"content-type" : "application/json"});
        res.end(JSON.stringify({ message: "User Updated", user: users[userIndex] }));

      }

    });
    return;
  }

  // delete user by url
  else if(method === "DELETE" && url.startsWith("/users/")){
    const userName=url.split("/users/")[1];
    const userIndex=users.findIndex((u)=> u.name === userName);
    if(userIndex === -1){
      
        res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: `User : ${userName} Not Found` }));
      
    }else{
        const deletUser=users.splice(userIndex,1)[0];
        res.writeHead(200,{"content-type" : "application/json"});
        res.end(JSON.stringify({ message : " User DELETE ", user: deletUser  }));

    }
    return;
  }


  res.end();
});

server.listen(3000, () => {
  console.log("server started on port 3000");
});
