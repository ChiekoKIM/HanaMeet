import { dataSource } from "./infrastructures/typeorm/database";

async function main() {
    try {
        await dataSource.initialize();
        console.log("Connexion à PostgreSQL réussie !");
        const result = await dataSource.query("SELECT NOW()");
        console.log("Résultat :", result);

    } catch (error) {
        console.error("Erreur de connexion :", error);
    }
}

main();
