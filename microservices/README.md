# Manufacturing Microservices - Documentation

## What This Project Is

This project is a simple manufacturing domain microservices setup using Node.js and Express.

It contains 4 independent services:

- production-service
- machine-service
- quality-service
- supplychain-service

Each service:

- runs on its own port
- has its own API routes
- can be started independently
- can be scaled independently

## Folder Structure

```text
microservices/
  production-service/
    index.js
    package.json
  machine-service/
    index.js
    package.json
  quality-service/
    index.js
    package.json
  supplychain-service/
    index.js
    package.json
```

## How It Works

1. Each service starts an Express server.
2. Each service has in-memory sample data (arrays inside `index.js`).
3. Clients call each service directly using its port.
4. There is no database yet; data resets when a service restarts.

## Run The Services

From project root:
`C:\Users\VISHNU S\OneDrive\Desktop\Internship - Geekwick\Training\node.js\phase1\11032026\nodejs-sample`

Run all services in one terminal:

```bash
npm run run-all
```

Or run individually:

```bash
npm run production-service
npm run machine-service
npm run quality-service
npm run supplychain-service
```

## Service 1: production-service

Purpose:

- Manages production line details such as shift and daily output.

Port:

- `5101`

Endpoints:

- `GET /production-lines` -> returns all production lines
- `GET /production-lines/:id` -> returns one line by id

Examples:

- `http://localhost:5101/production-lines`
- `http://localhost:5101/production-lines/1`

## Service 2: machine-service

Purpose:

- Tracks machine status and maintenance due dates.

Port:

- `5102`

Endpoints:

- `GET /machines` -> returns all machines
- `GET /machines/:id` -> returns one machine by id

Examples:

- `http://localhost:5102/machines`
- `http://localhost:5102/machines/1`

## Service 3: quality-service

Purpose:

- Stores inspection data for production batches.

Port:

- `5103`

Endpoints:

- `GET /inspections` -> returns all inspections
- `GET /inspections/:id` -> returns one inspection by id

Examples:

- `http://localhost:5103/inspections`
- `http://localhost:5103/inspections/1`

## Service 4: supplychain-service

Purpose:

- Maintains supplier information and material lead times.

Port:

- `5104`

Endpoints:

- `GET /suppliers` -> returns all suppliers
- `GET /suppliers/:id` -> returns one supplier by id

Examples:

- `http://localhost:5104/suppliers`
- `http://localhost:5104/suppliers/1`

## Notes and Limitations

- This is a learning/demo setup.
- Data is hardcoded and not persistent.
- No authentication is implemented.
- No inter-service calls yet.

## Suggested Next Improvements

- Add POST/PUT/DELETE routes.
- Add a shared database (MongoDB or PostgreSQL).
- Add API gateway for a single entry point.
- Add Docker for containerized deployment.
- Add logging, validation, and error middleware.
