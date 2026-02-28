ALTER TABLE products ADD COLUMN created_at TIMESTAMP;
ALTER TABLE products ADD COLUMN updated_at TIMESTAMP;
ALTER TABLE products ADD COLUMN created_by VARCHAR(255);
ALTER TABLE products ADD COLUMN updated_by VARCHAR(255);

ALTER TABLE raw_materials ADD COLUMN created_at TIMESTAMP;
ALTER TABLE raw_materials ADD COLUMN updated_at TIMESTAMP;
ALTER TABLE raw_materials ADD COLUMN created_by VARCHAR(255);
ALTER TABLE raw_materials ADD COLUMN updated_by VARCHAR(255);