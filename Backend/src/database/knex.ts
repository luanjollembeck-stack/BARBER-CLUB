import knexConfig from 'knex'
import 'dotenv/config'

export const knex = knexConfig({
    client: "pg",
    connection: {},
    debug: true,
})

// import "dotenv/config";
// import knexConfig from "knex";

// const DB_HOST = process.env.DB_HOST;
// const DB_PORT = Number(process.env.DB_PORT || 5432);
// const DB_USER = process.env.DB_USER;
// const DB_PASSWORD = process.env.DB_PASSWORD;
// const DB_DATABASE = process.env.DB_DATABASE;

// if (!DB_HOST || !DB_USER || !DB_PASSWORD || !DB_DATABASE) {
//   throw new Error("Configurações do banco não encontradas");
// }

// export const knex = knexConfig({
//   client: "pg",
//   connection: {
//     host: DB_HOST,
//     port: DB_PORT,
//     user: DB_USER,
//     password: DB_PASSWORD,
//     database: DB_DATABASE,
//   },
// });