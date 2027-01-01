CREATE TABLE IF NOT EXISTS cart_items(email TEXT REFERENCES accounts(email),sku TEXT REFERENCES products(sku),quantity INTEGER NOT NULL CHECK(quantity>0),PRIMARY KEY(email,sku));
CREATE TABLE IF NOT EXISTS wishlist_items(email TEXT REFERENCES accounts(email),sku TEXT REFERENCES products(sku),PRIMARY KEY(email,sku));
CREATE INDEX IF NOT EXISTS products_category_brand_idx ON products(category,brand);
CREATE INDEX IF NOT EXISTS purchases_email_created_idx ON purchases(email,created);
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries(created_at);
