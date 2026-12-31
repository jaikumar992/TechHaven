CREATE TABLE IF NOT EXISTS categories(name TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS brands(name TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS products(
 sku TEXT PRIMARY KEY, category TEXT REFERENCES categories(name), brand TEXT REFERENCES brands(name),
 model TEXT NOT NULL, price INTEGER CHECK(price>=0), mrp INTEGER CHECK(mrp>=price),
 stock INTEGER CHECK(stock>=0), a TEXT,b TEXT,description TEXT,image TEXT);
CREATE TABLE IF NOT EXISTS enquiries(
 id TEXT PRIMARY KEY,name TEXT NOT NULL,email TEXT NOT NULL,message TEXT NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-101','Audio','Pulse','Studio One',6499,8999,8,'40 mm drivers','32 h battery','Over-ear headphones for long playlists and focused listening.','1505740420928-5e560c06d30e.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Laptops') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Apple') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-102','Laptops','Apple','MacBook Pro 13',79990,99990,2,'8 GB RAM','256 GB SSD','Compact notebook for creative projects and everyday work.','1517336714731-489689fd1ca8.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Phones') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Apple') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-103','Phones','Apple','iPhone X',18999,21999,4,'64 GB','5.8 inch OLED','Pocket-sized smartphone with a dual rear camera.','1580910051074-3eb694886505.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Watches') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Orbit') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-104','Watches','Orbit','Air Watch',3999,4999,9,'AMOLED','5 ATM','Lightweight activity tracker for workouts and daily routines.','1523275335684-37898b6baf30.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Cameras') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Canon') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-105','Cameras','Canon','EOS Studio',48990,48990,0,'24 MP','APS-C','Interchangeable lenses for portraits and landscapes.','1516035069371-29a1b244cc32.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('TVs') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Vista') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-106','TVs','Vista','Vision 55',35999,42999,3,'4K UHD','55 inch LED','Large smart display for movie nights.','1593359677879-a4bb92f829d1.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-107','Audio','Pulse','Glow Mini',2499,3499,1,'12 W','Bluetooth 5','Portable speaker with colour lighting.','1589003077984-894e133dabab.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Laptops') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Apple') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-108','Laptops','Apple','MacBook Air',58999,64999,7,'8 GB RAM','256 GB SSD','Light notebook for study and travel.','1541807084-5c52b6b3adef.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Cameras') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Polaroid') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-109','Cameras','Polaroid','Instant Classic',8999,9999,5,'Instant film','Built-in flash','Print memories as you shoot.','1526170375885-4d8ecf77b99f.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Phones') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Apple') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-110','Phones','Apple','iPhone 7',9999,9999,0,'32 GB','4.7 inch LCD','Compact phone with a physical home button.','1511707171634-5f897ff02aa9.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-111','Audio','Pulse','Quiet Max',7499,9999,6,'ANC','45 h battery','Noise cancelling headphones for commuting.','1546435770-a3e426bf472b.webp') ON CONFLICT DO NOTHING;
