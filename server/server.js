const express = require('express');
const pool = require('./database');
const cors = require('cors')

const port = process.env.PORT || 3000;
const app = express();


app.use(cors({ origin: 'http://localhost:8080', credentials: true }));
app.use(express.json());

app.listen(port, () => {
    console.log("Server is listening to port " + port)
});


// Returns all the records of the "trips" table
app.get('/api/trips', async (req, res) => {
    try {
        console.log("A GET all request has arrived");
        const trips = await pool.query(
            "SELECT * FROM trips ORDER BY id"
        );
        res.json(trips.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});


// TODO E1-Q09: see the exam question (GET controller that returns one trip, given its id)


// TODO E1-Q12: see the exam question (PUT controller that updates a trip, given its id)
