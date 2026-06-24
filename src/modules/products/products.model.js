import { sql } from '../../db/db.js';

export const getProducts = async ({ limit, cursorCreatedAt, cursorId, category }) => {
    let query;

    if (category) {
        if (cursorCreatedAt && cursorId) {
            query = sql`
                SELECT *, created_at::text AS created_at_str 
                FROM products
                WHERE category = ${category}
                AND (created_at, id) < (${cursorCreatedAt}, ${cursorId})
                ORDER BY created_at DESC, id DESC
                LIMIT ${limit}
            `;
        } else {
            query = sql`
                SELECT *, created_at::text AS created_at_str 
                FROM products
                WHERE category = ${category}
                ORDER BY created_at DESC, id DESC
                LIMIT ${limit}
            `;
        }
    } else {
        if (cursorCreatedAt && cursorId) {
            query = sql`
                SELECT *, created_at::text AS created_at_str 
                FROM products
                WHERE (created_at, id) < (${cursorCreatedAt}, ${cursorId})
                ORDER BY created_at DESC, id DESC
                LIMIT ${limit}
            `;
        } else {
            query = sql`
                SELECT *, created_at::text AS created_at_str 
                FROM products
                ORDER BY created_at DESC, id DESC
                LIMIT ${limit}
            `;
        }
    }

    return await query;
};
