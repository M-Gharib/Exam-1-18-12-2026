const Pool = require('pg').Pool;

const pool = new Pool({
    user: "",     // Enter your username here
    password: "", // Enter your password here
    database: "", // Enter your database name here
    host: "localhost",
    port: "5432"
});


const execute = async (query1, query2) => {
    try {
        await pool.query(query1); // sends queries
        await pool.query(query2);
        return true;
    } catch (error) {
        console.error(error.stack);
        return false;
    }
};

const createTblQuery1 = `
    CREATE TABLE IF NOT EXISTS "trips" (
        "id" SERIAL PRIMARY KEY,
        "tripname" VARCHAR(200) NOT NULL,
        "tripcode" VARCHAR(200) NOT NULL,
        "tripdays" integer NOT NULL,
        "participants" integer NOT NULL,
        "buses" integer NOT NULL,
        "description" VARCHAR(200)
    );`;


const insertDataQuery = `WITH data (tripname, tripcode, tripdays, participants, buses, description) AS
    (
    VALUES
        ('Lahemaa National Park Tour', 'EST-LHM-01', 1, 100, 2, 'Lahemaa National Park Tour ...'),
        ('Saaremaa Island Weekend', 'EST-SAA-02', 3, 150, 3, 'Saaremaa Island Weekend ...'),
        ('Tallinn Old Town Walk', 'EST-TLN-03', 1, 45, 1, 'Tallinn Old Town Walk ...'),
        ('Pärnu Beach Getaway', 'EST-PRN-04', 2, 200, 4, 'Pärnu Beach Getaway ...')
    )

    INSERT INTO trips(tripname, tripcode, tripdays, participants, buses, description)
    SELECT d.tripname, d.tripcode, d.tripdays, d.participants, d.buses, d.description
    FROM data d
    WHERE NOT EXISTS (SELECT * FROM trips WHERE id = 1);`


// A function to execute the previous queries
execute(createTblQuery1, insertDataQuery).then(result => {
    if (result) {
        console.log('If it does not exist, table "trips" is created');
    }
});

module.exports = pool;
