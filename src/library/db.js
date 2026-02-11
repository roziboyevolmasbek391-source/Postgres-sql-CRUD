import { Pool } from "pg"

const pool = new Pool( {
	user: "olmas",
	host: "localhost",
	database: "notesapp",
	password: "math",
	port: 5432,
	max: 20,
	idleTimeoutMillis: 30_000,
	connectionTimeoutMillis: 2_000,
} )

let client = null

export async function query( SQL, ...params ) {

	try {

		client = await pool.connect()

		const { rows } = await client.query( SQL, params )

		return rows
	}
	finally {

		if ( client ) {

			client.release()
		}
	}
}
