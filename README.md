# WAD Exam - Excursion trips (baseline)

Vue.js 3 front end + Node.js/Express back end + PostgreSQL.

Instructions

- In this exam, you are not required to write or run any code. For every question, choose the correct answer from the four available options.
- Read the options carefully: every wrong option contains a realistic mistake, sometimes only a single character or word.
- The complete project is available as a baseline repository. You may browse it to see the context of every question; the places where code is missing are marked with comments such as `TODO E1-Q01: see the exam question`.
- You may use the baseline repository to try an option out. Its TODO comments show where the code of each task belongs.
- You do not need to commit or push anything.


# Project setup


## Clone the repository
```
git clone <repo-url>
```

## Navigate to the project directory
```
cd <project name>
```

## Project setup
```
npm install
```

### Database info
Complete the information related to your database (db name, password) in the `database.js` file that is in the `server` directory.

### Run the Back-end (http://localhost:3000)
```
npm run server
```

### Run the Front-End with hot reload (http://localhost:8080)
```
npm run serve
```

## Current state
- `Trips.vue` fetches the records on mount (`fetchRecords()`) and stores them in the `trips []` array, but it does not  show them yet (Figure 1 of the exam).
- `Trip.vue` receives one trip as a prop, but its template and style are missing.
- `ATrip.vue` has the data (`trip`, `maxPerBus`), but no template, no methods and no form style.
- `server.js` has only the controller that returns all the trips.


