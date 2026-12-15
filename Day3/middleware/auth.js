const Auth=(reqs,res,next)=>{
     const password=12345;
      const value=parseInt(reqs.query.password);
      const auth=password===value;

      if(!auth){
        res.send("wrong user");
      }
      next();
}

module.exports={Auth};