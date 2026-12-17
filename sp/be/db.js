const mysql=require('mysql2');
require('dotenv').config();
const db=mysql.createConnection(
    {
        host:process.env.DB_HOST,
        user:process.env.DB_USER,
        password:process.env.DB_PASSWORD,
        database:process.env.DB_NAME,
        port:process.env.DB_PORT,

        // Allow MySQL public key retrieval
        allowPublicKeyRetrieval: true   // use this option if you encounter the "Public Key Retrieval is not allowed" error
    }
);
db.connect((err)=>{
                  if(err){
                   console.error('MySQl connection failed :',err.message);
                   return;
                  }
      console.log("Mysql connection successful!");
         
    }
);

module.exports=db;