import { Router } from "express";
import pool from "../db.js";

const router = Router();

//create a new todo

router.post("/", async (req, res) => {
    try {
        const { description, completed } = req.body;
        const newTodo = await pool.query(
            "INSERT INTO todo (description,completed) VALUES($1,$2) RETURNING*",
            [description, completed || false]);
        res.json(newTodo.rows);
    }
    catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");


    }
});


//get all todos

router.get("/", async (req, res) => {
    try {
        const allTodo = await pool.query("Select * From todo ");
        res.json(allTodo.rows);
    }
    catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});
//get todo by id

    router.get("/:id", async (req, res) => {
        try {
                const { id } = req.params;

                const todo = await pool.query(
                "SELECT * FROM todo WHERE todo_id = $1",
                [id]
        );

        if (todo.rows.length === 0) {
            return res.status(404).json({ error: "Todo not found" });
        }

        res.json(todo.rows[0]);
    }
    catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});


//update todo

router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { description, completed } = req.body;
        if (!description) {
            return res.status(400).json({ error: "Description is required" });
        }
        const updatedTodo = await pool.query(
            "UPDATE todo SET description = $1, completed = $2 WHERE todo_id = $3 RETURNING *",
            [description, completed || false, id]
        );
        if (updatedTodo.rows.length === 0) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.json({
            message: "Todo was updated!",
            todo: updatedTodo.rows,
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

//delete todo

router.delete("/:id",async (req,res)=>{
    try{
        const{id}=req.params;
        await pool.query("DELETE FROM todo WHERE todo_id = $1",[id]);
        res.json("todo was deleted");
    }
    catch(err){
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

export default router;

