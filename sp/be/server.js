const path=require('path');
const express=require('express');
const cors=require('cors');

const app=express();
require('dotenv').config();

const db=require('./db');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../fe')));

app.get('/',(req,res)=>{
    res.send('student portal backend server is running');
})

app.get('/students',(req,res)=>{
    db.query('SELECT * FROM students',(err,result)=>{
        if(err){
            console.log(err);
        }else{
            res.send(result);
        }
    });
});



app.get('/search', (req, res) => {

    const search = req.query.search;

    const sql = "SELECT * FROM students WHERE department LIKE ?";

    db.query(sql, [`%${search}%`], (err, result) => {

        if (err) {
            return res.status(500).send(err.message);
        }

        res.json(result);
    });

});






// post API add new student
app.post('/students',(req,res)=>{
    const {name,email,department,phone}=req.body;
    const sql='INSERT INTO students (name,email,department,phone) values(?,?,?,?)';
     db.query(sql,[name,email,department,phone],(err,result)=>{
        if(err)
        {
            return res.status(500).json({message:'error student issertion',error:err.message});
        }
        res.status(201).json({message:'student inserted successfully',studentId:result.insertId});
     }
    );
}



);



const PORT=process.env.PORT || 3001;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});
