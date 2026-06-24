import { getProducts } from './products.model.js';

export const getProductsController = async (req, res) => {
    try {
        const limitStr = req.query.limit;
        const limit = parseInt(limitStr, 10) || 12;
        const maxLimit = Math.min(limit, 100);
        
        const cursor = req.query.cursor;
        const category = req.query.category;

        let cursorCreatedAt = null;
        let cursorId = null;

        if (cursor) {
            try {
                const decoded = Buffer.from(cursor, 'base64').toString('utf-8');
                const parsed = JSON.parse(decoded);
                if (parsed.created_at && parsed.id) {
                    cursorCreatedAt = parsed.created_at;
                    cursorId = parsed.id;
                }
            } catch (err) {
                return res.status(400).json({ error: 'Invalid cursor format' });
            }
        }

        const products = await getProducts({ 
            limit: maxLimit + 1, 
            cursorCreatedAt, 
            cursorId, 
            category 
        });

        let nextCursor = null;
        const hasMore = products.length > maxLimit;
        
        const results = hasMore ? products.slice(0, maxLimit) : products;

        if (results.length > 0) {
            const lastProduct = results[results.length - 1];
            
            const cursorPayload = JSON.stringify({
                created_at: lastProduct.created_at_str,
                id: lastProduct.id
            });
            nextCursor = Buffer.from(cursorPayload).toString('base64');
        }

        const cleanedResults = results.map(p => {
            const { created_at_str, ...rest } = p;
            return rest;
        });

        return res.json({
            data: cleanedResults,
            nextCursor: hasMore ? nextCursor : null
        });

    } catch (error) {
        console.error('Error fetching products:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};
