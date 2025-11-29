const { log } = require("console");
const express=require("express");
var methodOverride = require('method-override');
 const app=express();
  
 const path=require("path");
  
 const { v4: uuidv4 } = require('uuid');


  let port=8080;
    
   app.use(express.urlencoded({extended:true}));
   app.use(express.json());
   app.use(express.static("public"));
   app.use(express.static(path.join(__dirname,"public")));
   app.use(methodOverride('_method'));
   app.set("view engine","ejs");
   app.set("views",path.join(__dirname,"views"));
   

 let posts=[
     {   id: uuidv4(),
        username:"apnacollege",
        content:"i love coding!"
     },
     {   id:uuidv4(),
        username:"YogeshMalviya",
        content:"Hard work is important to achieve success"
     },
     {   id:uuidv4(),
        username:"Reshu",
        content:" i got my first internship"
     }
 ]


    app.get("/",(req,res)=>{
           res.send("server is on");
    })
      
     // all post
    app.get("/posts",(req,res)=>{
          res.render("index",{posts});
    })
    
    // new post
     app.get("/posts/new",(req,res)=>{
          res.render("new")
     })

     app.post("/posts",(req,res)=>{
        let id=uuidv4();
        let{username,content}=req.body;
         
            posts.push({id,username,content});
            res.redirect("/posts");
     })

     // show post in detail

     app.get("/posts/:id",(req,res)=>{
            let {id}=req.params;
            let post=posts.filter((el)=>{
                return el.id==id;
            })

             res.render("show",{post})
     })  
    // to update the data 
     app.get("/posts/:id/edit",(req,res)=>{
      let{id}=req.params;
       console.log(id);
      let post=posts.filter((el)=>{
         return el.id==id;
       });
     
       res.render("edit",{post});
     })


    app.patch("/posts/:id",(req,res)=>{
        let{id}=req.params;
         let newContent=req.body.content;// req.body={'content':'dsjfsdfk'}
            let post=posts.filter((el)=>{
                   return el.id==id;
            });
            post[0].content=newContent;
             
       
         res.redirect("/posts");
    })

    //delete post
     app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((el)=>{
      return el.id!==id;
});
        res.redirect("/posts");
     })

      

  app.listen(port,()=>{
   console.log(`we are on ${port}`);
  })