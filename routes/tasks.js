const express = require("express");
const router = express.Router();
const db = require("../db");


// CREATE TASK
router.post("/", (req,res)=>{

    const {
        title,
        description,
        status,
        priority,
        due_date,
        user_id
    } = req.body;

    const sql =
    `INSERT INTO tasks
    (title,description,status,priority,due_date,user_id)
    VALUES(?,?,?,?,?,?)`;

    db.query(
        sql,
        [
            title,
            description,
            status,
            priority,
            due_date,
            user_id
        ],
        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Task Created Successfully"
            });

        }
    );

});


// GET ALL TASKS
router.get("/", (req,res)=>{

    const sql = `
    SELECT
    tasks.id,
    tasks.title,
    tasks.description,
    tasks.status,
    tasks.priority,
    tasks.due_date,
    users.name AS assigned_to

    FROM tasks

    JOIN users
    ON tasks.user_id = users.id
    `;

    db.query(sql,(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


// GET TASK BY ID
router.get("/:id",(req,res)=>{

    const sql = `
    SELECT
    tasks.*,
    users.name AS assigned_to

    FROM tasks

    JOIN users
    ON tasks.user_id = users.id

    WHERE tasks.id = ?
    `;

    db.query(sql,[req.params.id],(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


// UPDATE TASK STATUS
router.put("/:id",(req,res)=>{

    const {status} = req.body;

    db.query(
        "UPDATE tasks SET status=? WHERE id=?",
        [status,req.params.id],
        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Task Updated Successfully"
            });

        }
    );

});


// DELETE TASK
router.delete("/:id",(req,res)=>{

    db.query(
        "DELETE FROM tasks WHERE id=?",
        [req.params.id],
        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Task Deleted Successfully"
            });

        }
    );

});

module.exports = router;