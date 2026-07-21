## Module

Database Optimization & Reliability

## Objective

Improve database performance, configure automated backups, validate data integrity, and prepare benchmarking results.

## Features

### Database Index Optimization

* Employee Name Index
* Employee Email Index
* Attendance Employee Index
* Leave Employee Index

### Scheduled Database Backup

* PostgreSQL backup using pg_dump
* Automatic backup scheduling
* Backup file generation

### Performance Benchmark

* Query execution time measurement
* Database performance monitoring

### Data Integrity Validation

* Foreign key validation
* Orphan record detection

## Technologies Used

* Node.js
* PostgreSQL
* pg
* dotenv
* node-cron

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Navigate to Project

```bash
cd Vinay_Day24_BE-D24-002
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create .env file:

```env
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=flowtrack360
```

## Running the Project

### Start Backup Scheduler

```bash
npm run backup
```

### Run Benchmark

```bash
npm run benchmark
```

### Run Integrity Validation

```bash
npm run integrity
```

## Expected Output

### Benchmark

```text
Rows: 1000
Execution Time: 12 ms
```

### Integrity Check

```text
Data Integrity Valid
```
