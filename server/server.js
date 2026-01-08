import express from 'express'
import mysql from 'mysql2'
import cors from 'cors'

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Archan@2003',
    database: 'node_db'
});

db.connect(err => {
    if(err) {
        console.log("DB Error:", err);
    } else {
        console.log("Mysql connected");
    }
});

app.get('/', (req,res) => {
    const sql = " SELECT * FROM exam";
    db.query(sql, (err, result) => {
        if(err) {
            console.log(err);
             return res.json([]);
        }
       res.json(result);
    });
});

app.post('/exam', (req, res) => {
    const sql = "INSERT INTO exam (`Name`, `Email`)  VALUES (?, ?)";
    console.log(req.body)
    const values = [
        req.body.name,
        req.body.email
    ]
    db.query(sql, values, (err, result) => {
        if(err) return res.json(err);
        return res.json(result);
    });
});

app.get('/exam/:id', (req,res) => {
    const sql = " SELECT * FROM exam WHERE ID = ?";
    const id = req.params.id;

    db.query(sql,[id], (err, result) => {
        if(err) return res.json(err);
        return res.json(result[0])
    });
});

app.put('/update/:id', (req,res) => {
    const sql = ' UPDATE exam SET `Name`=?, `Email`=? WHERE ID = ?';
    const id = req.params.id;

    db.query(sql,[req.body.name, req.body.email, id], (err, result) => {
        if(err) return res.json({message: "error inside server"});
        return res.json(result);
    });
});

app.delete('/delete/:id', (req, res) => {
     const sql = 'DELETE FROM exam WHERE ID = ?';
    const id = req.params.id;

    db.query(sql,[id], (err, result) => {
        if(err) return res.json({message: "error inside server"});
        return res.json(result);
    });
})

app.listen(3000, () => {
    console.log("server is start");
});