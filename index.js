import express from "express"
import cors from "cors"
import { query } from "./src/library/db.js"

const app = express()

app.use( cors() )
app.use(express.json())


app.post("/notes", async (req, res) => {
	const { note } = req.body
	if (!note) {
		return res.status(400).send({ error: "note required" })
	}

	const rows = await query(
		`insert into notes (note) values ($1) returning *`,
		note
	)

	res.status(201).send(rows[0])
})

app.get("/", async (req, res) => {
	const rows = await query(`select * from notes order by id desc`)
	res.send(rows)
})

app.get( "/notes/:id", async ( req, res ) => {

	const { id } = req.params

	res.send( await query( `select * from notes where id = $1`, id ) )
} ) 

app.put("/notes/:id", async (req, res) => {
	const { id } = req.params
	const { note } = req.body

	if (!note) {
		return res.status(400).send({ error: "note required" })
	}

	const rows = await query(
		`update notes
		 set note = $1
		 where id = $2
		 returning *`,
		note,
		id
	)

	if (!rows.length) {
		return res.status(404).send({ error: "note not found" })
	}

	res.send(rows[0])
})

app.delete("/notes/:id", async (req, res) => {
	const { id } = req.params

	const rows = await query(
		`delete from notes where id = $1 returning *`,
		id
	)

	if (!rows.length) {
		return res.status(404).send({ error: "note not found" })
	}

	res.send({ deleted: true, note: rows[0] })
})



app.listen( 3_000, () => console.info( 3_000 ) )
