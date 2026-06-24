INSERT INTO products (
    product_name,
    category,
    price,
    storage,
    ram,
    camera,
    discount,
    created_at,
    updated_at
)
SELECT
    (
        ARRAY[
    'MOTOROLA g37',
    'Google Pixel 9',
    'Samsung Galaxy A06',
    'iQOO 15R Dark Knight',
    'Asus ROG Phone 6',
    'Apple iPhone 15',
    'Apple iPhone 16 Pro',
    'Samsung Galaxy S25',
    'Samsung Galaxy M35',
    'Samsung Galaxy F55',
    'OnePlus 13',
    'OnePlus Nord CE 4',
    'OnePlus Nord 5',
    'Xiaomi 15',
    'Xiaomi Redmi Note 14',
    'Xiaomi Redmi 13C',
    'POCO X7 Pro',
    'POCO F7',
    'POCO M7 Pro',
    'Realme GT 7',
    'Realme Narzo 80 Pro',
    'Realme P3 Ultra',
    'Vivo V50',
    'Vivo T4',
    'Vivo X200 Pro',
    'OPPO Reno 14',
    'OPPO F29 Pro',
    'OPPO Find X8',
    'Nothing Phone 3',
    'Nothing Phone 2a',
    'Google Pixel 8a',
    'Google Pixel 9 Pro',
    'Motorola Edge 60 Fusion',
    'Motorola Razr 60',
    'Motorola G85',
    'iQOO Neo 10',
    'iQOO Z10',
    'iQOO 13',
    'Honor 400',
    'Honor Magic 7 Pro',
    'Huawei Pura 70',
    'Huawei Mate 70 Pro',
    'Sony Xperia 1 VI',
    'Sony Xperia 10 VI',
    'Nokia G42',
    'Nokia X30',
    'Infinix GT 30 Pro',
    'Infinix Note 50',
    'Tecno Camon 40 Pro',
    'Tecno Pova 7'
]
    )[floor(random() * 50 + 1)],

    (
        ARRAY[
            'Budget / Entry-Level',
            'Mid-Range',
            'Premium'
        ]
    )[floor(random() * 3 + 1)],

    (10000 + random() * 35000)::INTEGER,

    (
        ARRAY[
            '64 GB ROM',
            '128 GB ROM',
            '256 GB ROM'
        ]
    )[floor(random()*3+1)],

    (
        ARRAY[
            '4 GB RAM',
            '6 GB RAM',
            '8 GB RAM',
            '12 GB RAM'
        ]
    )[floor(random()*4+1)],

    (
        ARRAY[
            '20MP',
            '50MP',
            '108MP'
        ]
    )[floor(random()*3+1)],

    ROUND((random()*20+1)::numeric, 2),

    NOW(),
    NOW()
FROM generate_series(1, 200000);



-- inserting a single product --

-- INSERT INTO products (
--     product_name,
--     category,
--     price,
--     storage,
--     ram,
--     camera,
--     discount
-- )
-- VALUES
-- ('MOTOROLA g73','Budget',15000,'64GB ROM','4GB RAM','50MP',11);