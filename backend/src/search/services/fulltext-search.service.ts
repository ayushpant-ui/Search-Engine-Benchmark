import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service.js";

@Injectable()
export class FullTextSearchService {
    constructor(private readonly databaseService: DatabaseService) {}

    async search(query: string): Promise<any> {
        const start = performance.now();

        const result = await this.databaseService.query(
            `Select * from products `
        )
    }

}