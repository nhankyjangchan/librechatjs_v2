# Fastify + Vue 3 web-app example.
***
During development, I deliberately focused on the backend, so the frontend here plays more of a supporting role—it's a minimal stub application that makes interacting with the API more visual and convenient than using **curl** or **Postman**.

This small project reflects my vision of what a well-designed, high-quality server-side API on Fastify might look like.
I really like this framework and can confidently recommend it to other developers.

I highly recommend visiting this amazing framework's **[website](https://fastify.dev/)**

# Frameworks and libraries:
***
## Backend:
- [Fastify v5.7](https://fastify.dev/)
- [Sequelize v6.37](https://sequelize.org/)
## Frontend:
- [Vue v3](https://vuejs.org/)
- [Vue Router v5](https://router.vuejs.org/)
- [Pinia v3](https://pinia.vuejs.org/)
- [TailwindCSS v4.2](https://tailwindcss.com/)

# Instructions:
***
### 1. Clone the project from the repository:
```bash
git clone https://github.com/nhankyjangchan/librechatjs_v2 librechatjs
cd librechatjs
```
### 2. Install **node.js** dependencies:
```bash
cd server
npm i
cd ../client
npm i
```
### 3. Create a database in **PostgreSQL**:
```bash
psql -U postgres
CREATE DATABASE librechatjs;
# Sequelize will automatically create tables when the backend starts
\q
```
### 4. Create a **.env** file for the backend:
```bash
cd server
mv ./.env.example ./.env
```
### 5. Run the frontend:
```bash
cd client
npm run dev
```
### 6. Connect to the database to check that it exists:
```bash
sudo systemctl start postgresql
psql -U postgres -d librechatjs
```
### 7. Run the backend:
```bash
cd server
npm run dev
```
### 8. Create an administrator:
```txt
Go to the login page, register a user with the name "admin" (or another name).
Connect to the database and run:
```
```bash
\c librechatjs
UPDATE users SET "isAdmin" = true WHERE username = 'admin';
```
## Done!
