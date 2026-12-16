import { loadEnvConfig } from "@next/env";
import { drizzle } from "drizzle-orm/node-postgres";
import { category } from "../schemas";
import { categories } from "./data/categories";

loadEnvConfig(process.cwd())//Carga las variables de entorno

async function seed() {
    const connectionString = process.env.DATABASE_URL

    if (!connectionString) {
        throw new Error("No se encontró DATABASE_URL. Verifica tu archivo .env.local")
    }

    const db = drizzle({
        connection: {
            connectionString
        }
    })

    await db.insert(category).values(categories)

    console.log("Datos ingresados correctamente")
}

seed().catch((error) => {
    console.error("Error ejecutando el seed:", error)
    process.exit(1)
})