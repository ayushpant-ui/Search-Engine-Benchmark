import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service.js";

@Injectable()
export class FullTextSearchService {
    constructor(private readonly databaseService: DatabaseService) {}

    async search(query: string): Promise<any> {
        const start = performance.now();

        const result = await this.databaseService.query(
            `SELECT 
            id,
            title,
            description,
            ts_rank(
                to_tsvector(
                'english',
                coalesce(title, '')|| '' || coalesce(description, '')
                 ),
                 plainto_tsquery('english', $1)
                 ) AS relevance
            FROM products
            WHERE
            to_tsvector(
            'english',
            coalesce(title, '') || '' || coalesce(description, '')
            )
            @@
            plainto_tsquery('english', $1)
            ORDER BY relevance DESC
            `,[query]
        );

        const end = performance.now();
        
        return {
            data: result.rows,
            total: result.rowCount,
            durationMs: Number((end - start).toFixed(2)),
        }
    }

}