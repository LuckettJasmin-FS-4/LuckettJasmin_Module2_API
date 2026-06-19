# LuckettJasmin_Module2_API


## Overview
This project is a REST API built using Node.js, Express, MongoDB, and Mongoose.

The API manages two collections:

- Templates
- Customers

A Customer has a Template relationship through a MongoDB ObjectId reference.

---

## Technologies Used

- Node.js
- Express
- MongoDB
- Mongoose
- Postman
- dotenv
- cors

---

## Models

### Template

Properties:

- name (String)
- category (String)
- price (Number)
- isPremium (Boolean)

### Customer

Properties:

- customerName (String)
- email (String)
- purchaseDate (Date)
- template (ObjectId Reference)

---

## API Routes

### Templates

GET /api/templates

GET /api/templates/:id

POST /api/templates

PUT /api/templates/:id

DELETE /api/templates/:id

### Customers

GET /api/customers

GET /api/customers/:id

POST /api/customers

PUT /api/customers/:id

DELETE /api/customers/:id

---

## Relationship

A Customer references a Template using the template field.

Example:

Customer → Template

Jasmin Luckett → Restaurant Website

---

## Testing

All API endpoints were tested using Postman.

CRUD operations completed:

- Create
- Read
- Update
- Delete

for both Templates and Customers collections.

---

## Author

Jasmin Luckett

Full Sail University

Module 2 API Assignment
