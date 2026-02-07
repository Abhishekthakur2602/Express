const express = require('express');
const { use } = require('react');
const app = express();

const users = [{
    name: 'Abhi',
    kidneys : [{
     healthy :   false
    }]
}];

app.use(express.json());

app.get('/' , function(req, res ){
    const abhikidney = users[0].kidneys;
    const numberofkidney = abhikidney.length;
    let numberofHealthyKidney = 0;
    for(let i=0;i<numberofkidney;i++){
      if(abhikidney[i].healthy){
        numberofHealthyKidney = numberofHealthyKidney + 1;
      }
    }
   let numberofunHealthyKidneys = numberofkidney - numberofHealthyKidney;
   res.json({
     numberofkidney,
     numberofHealthyKidney,
     numberofunHealthyKidneys,
   });
})


app.post('/' , function(req, res){
    //res.send("Post working");
    let isHealthy = req.body.healthy;// this is the way to take input from the user in post request

    if(isHealthy === undefined)
{
    isHealthy = false;
}  
  const newKidney = {
        healthy : isHealthy
        
    }
    users[0].kidneys.push(newKidney);
    res.json({
        kidneys: users[0].kidneys,
        msg: "New kidney added successfully"
        
    });
})

app.put('/' , function(req, res){
    //res.send("Update working");

    const kidneylength = users[0].kidneys.length;

    for(let i=0;i<kidneylength;i++){
        if(users[0].kidneys[i].healthy === false && i % 2 == 1){
           users[0].kidneys[i].healthy = true;
        }
    }
    res.json({
        msg: "update successfully",
        kidneys : users[0].kidneys

    })
    
});

app.delete("/", function (req, res) {
    //res.send("delete working");
 users[0].kidneys = users[0].kidneys.filter(kidneys => kidneys.healthy == true);

    const kidneylength = users[0].kidneys.length;

   // for(let i=0;i<kidneylength;i++){
     //  if(users[0].kidneys[i].healthy === false){
       // users[0].kidneys.splice(i,1);
      // }
   // }
    res.json({
        msg : "deletion successfull",
        kidneys : users[0].kidneys
    })
});

app.listen(3000 , function () {
        console.log("Server is listening at port 3000");
    });
