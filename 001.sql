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
INSERT INTO products VALUES ('TH-101','Audio','Pulse','Studio One',6499,8999,8,'40 mm drivers','32 h battery','Over-ear headphones for long playlists and focused listening.','emerald/6.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Laptops') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Apple') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-102','Laptops','Apple','MacBook Pro 13',79990,99990,2,'8 GB RAM','256 GB SSD','Compact notebook for creative projects and everyday work.','emerald/8.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Phones') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Apple') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-103','Phones','Apple','iPhone X',18999,21999,4,'64 GB','5.8 inch OLED','Pocket-sized smartphone with a dual rear camera.','1580910051074-3eb694886505.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Watches') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Orbit') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-104','Watches','Orbit','Air Watch',3999,4999,9,'AMOLED','5 ATM','Lightweight activity tracker for workouts and daily routines.','emerald/2.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Cameras') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Canon') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-105','Cameras','Canon','EOS Studio',48990,48990,0,'24 MP','APS-C','Interchangeable lenses for portraits and landscapes.','emerald/9.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('TVs') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Vista') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-106','TVs','Vista','Vision 55',35999,42999,3,'4K UHD','55 inch LED','Large smart display for movie nights.','emerald/10.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-107','Audio','Pulse','Glow Mini',2499,3499,1,'12 W','Bluetooth 5','Portable speaker with colour lighting.','emerald/7.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Laptops') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Apple') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-108','Laptops','Apple','MacBook Air',58999,64999,7,'8 GB RAM','256 GB SSD','Light notebook for study and travel.','1541807084-5c52b6b3adef.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Cameras') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Polaroid') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-109','Cameras','Polaroid','Instant Classic',8999,9999,5,'Instant film','Built-in flash','Print memories as you shoot.','emerald/21.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Phones') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Apple') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-110','Phones','Apple','iPhone 7',9999,9999,0,'32 GB','4.7 inch LCD','Compact phone with a physical home button.','1511707171634-5f897ff02aa9.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-111','Audio','Pulse','Quiet Max',7499,9999,6,'ANC','45 h battery','Noise cancelling headphones for commuting.','1546435770-a3e426bf472b.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-112','Audio','Pulse','Pods Noir',2499,2499,9,'ANC earbuds','24 h with case','Wireless earbuds with a pocket charging case.','emerald/1.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Phones') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-113','Phones','Nova','N7 Forest',26999,31499,16,'128 GB','6.4 inch OLED','Dual SIM smartphone for photos and streaming.','emerald/3.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Accessories') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Volt') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-114','Accessories','Volt','Reserve 20',1899,2199,4,'20000 mAh','22 W USB-C','Portable power bank for a weekend away.','emerald/4.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Gaming') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Arc') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-115','Gaming','Arc','Vector Pad',3499,3499,11,'Bluetooth','USB-C','Wireless controller with dual analog sticks.','emerald/5.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-116','Audio','Pulse','Air Buds',2999,3499,18,'10 mm drivers','28 h with case','Compact white wireless earbuds for daily listening.','emerald/11.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Gaming') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Arc') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-117','Gaming','Arc','Type 87',4399,5099,6,'87 keys','Tactile switches','Mechanical gaming keyboard with a compact layout.','emerald/12.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Gaming') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Arc') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-118','Gaming','Arc','Swift X',1799,1799,13,'12000 DPI','6 buttons','Lightweight optical gaming mouse.','emerald/13.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Accessories') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Volt') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-119','Accessories','Volt','Nano 45',1299,1499,1,'45 W','USB-C PD','Compact wall charger for phones and tablets.','emerald/14.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Tablets') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-120','Tablets','Nova','Tab S',21990,25690,8,'11 inch','128 GB','Slim tablet for note taking and video calls.','emerald/15.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Watches') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Orbit') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-121','Watches','Orbit','Classic 42',5299,5299,15,'42 mm','AMOLED','Round smartwatch with interchangeable bands.','emerald/16.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Watches') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Orbit') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-122','Watches','Orbit','Move Lite',1699,1999,3,'14 day battery','5 ATM','Slim fitness band for daily activity tracking.','emerald/17.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Phones') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-123','Phones','Nova','Fold Duo',69999,81699,10,'256 GB','7.6 inch display','Folding phone with a large screen for multitasking.','emerald/18.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Gaming') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Arc') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-124','Gaming','Arc','Go Mini',18999,18999,17,'6 inch IPS','128 GB','Portable gaming console with integrated controls.','emerald/19.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Accessories') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Volt') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-125','Accessories','Volt','Flash Vault',5999,6999,5,'1 TB','USB 3.2','Pocket external SSD for backups and large files.','emerald/20.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Cameras') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Vista') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-126','Cameras','Vista','Pocket Zoom',25999,30299,12,'20 MP','10x zoom','Compact camera with an optical zoom lens.','emerald/21.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Laptops') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Arc') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-127','Laptops','Arc','Strike 16',85990,85990,0,'16 GB RAM','144 Hz','Dedicated gaming laptop with a high refresh display.','emerald/22.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-128','Audio','Pulse','Record USB',3999,4699,7,'24 bit','Cardioid','Desktop microphone for calls and podcasts.','emerald/23.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Gaming') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Arc') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-129','Gaming','Arc','Comms Pro',4499,5199,14,'50 mm drivers','Boom microphone','Over-ear gaming headset with chat controls.','emerald/24.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('TVs') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Vista') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-130','TVs','Vista','Beam Mini',22999,22999,2,'1080p','HDMI','Portable projector for home movie nights.','emerald/25.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-131','Audio','Pulse','Cloud Studio',8499,9899,9,'Adaptive ANC','45 h battery','White over-ear headphones for travel.','emerald/26.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-132','Audio','Pulse','Fit Buds',3599,4199,16,'IPX5','Bluetooth 5.3','Secure sport earbuds for training sessions.','emerald/27.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Echo') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-133','Audio','Echo','Shelf One',6999,6999,4,'40 W','Aux input','Bookshelf speaker for a home listening setup.','emerald/28.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Pulse') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-134','Audio','Pulse','Moss Edition',5499,6399,11,'35 h battery','Bluetooth 5.3','Green wireless headphones with padded ear cushions.','emerald/29.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Audio') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Echo') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-135','Audio','Echo','Wave Radio',1999,2299,18,'FM tuner','12 h battery','Portable radio with a rechargeable battery.','emerald/30.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Watches') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Orbit') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-136','Watches','Orbit','Trail Pro',7299,7299,6,'GPS','5 ATM','Outdoor smartwatch with route tracking.','emerald/31.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Watches') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Orbit') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-137','Watches','Orbit','Steel Loop',8499,9899,13,'46 mm','AMOLED','Silver smartwatch with a stainless steel case.','emerald/32.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Watches') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Orbit') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-138','Watches','Orbit','Luxe',9999,11699,1,'41 mm','7 day battery','Bronze watch with smart notifications.','emerald/33.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Phones') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-139','Phones','Nova','Rose 5G',19999,19999,8,'128 GB','5000 mAh','Rose gold smartphone with fast charging.','emerald/34.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Phones') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-140','Phones','Nova','Lens Pro',42999,50199,15,'256 GB','50 MP main camera','Camera phone for portraits and low light photos.','emerald/35.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Laptops') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-141','Laptops','Nova','Book Gold',57990,67690,3,'16 GB RAM','512 GB SSD','Light gold notebook for study and work.','emerald/36.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Laptops') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-142','Laptops','Nova','Slim 14',62990,62990,10,'14 inch IPS','16 GB RAM','Portable silver ultrabook for hybrid work.','emerald/37.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Tablets') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-143','Tablets','Nova','Canvas 12',33999,39699,17,'12 inch','256 GB','Large tablet for illustration and reading.','emerald/38.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Laptops') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-144','Laptops','Nova','Studio 15',75999,88699,5,'32 GB RAM','1 TB SSD','Performance laptop for content creators.','emerald/39.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Computers') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Vista') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-145','Computers','Vista','Desk One',65999,65999,12,'24 inch IPS','16 GB RAM','All-in-one desktop with a built-in display.','emerald/40.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Accessories') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Volt') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-146','Accessories','Volt','Charge Max',2699,3099,0,'25000 mAh','65 W','Power bank with a digital battery indicator.','emerald/41.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Accessories') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Volt') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-147','Accessories','Volt','Dock Air',2199,2599,7,'15 W','Qi','Desktop wireless charging stand.','emerald/42.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Accessories') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Volt') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-148','Accessories','Volt','Link Hub',1599,1599,14,'6 ports','HDMI','USB-C hub for monitors and peripherals.','emerald/43.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Accessories') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Nova') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-149','Accessories','Nova','Glide',1299,1499,2,'2400 DPI','Bluetooth','Wireless mouse with quiet switches.','emerald/44.webp') ON CONFLICT DO NOTHING;

INSERT INTO categories VALUES ('Gaming') ON CONFLICT DO NOTHING;
INSERT INTO brands VALUES ('Arc') ON CONFLICT DO NOTHING;
INSERT INTO products VALUES ('TH-150','Gaming','Arc','Vector Ice',3999,4699,9,'Haptic feedback','USB-C','White game controller for PC play.','emerald/45.webp') ON CONFLICT DO NOTHING;
