import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service.js";

@Injectable()
export class NormalSearchService {

    constructor(private readonly databaseService: DatabaseService){}

    async search(query: string): Promise<any> {
        const start = performance.now();

        const result = await this.databaseService.query(
            `SELECT *
            from products
            where title ILIKE $1`,
            [`%${query}%`]
        )

        const end = performance.now();

        return {
            data : result.rows,
            total : result.rowCount,
            durationMs: Number((end - start).toFixed(2))
        };
    }
}