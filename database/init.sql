-- ====================================================
-- MES Database Initialization Script (PostgreSQL)
-- POC Version - Drop và tạo lại database mỗi lần chạy
-- ====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop tables nếu tồn tại (cascade để xóa foreign keys)
DROP TABLE IF EXISTS design_goods_tag CASCADE;
DROP TABLE IF EXISTS design_goods_role_user CASCADE;
DROP TABLE IF EXISTS design_goods_attribute CASCADE;
DROP TABLE IF EXISTS design_goods CASCADE;

-- ====================================================
-- Bảng: design_goods (Sản phẩm thiết kế)
-- ====================================================
CREATE TABLE design_goods (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(255),
  customer_design_goods_code VARCHAR(100),
  customer_id VARCHAR(100),
  customer_name VARCHAR(255),
  provider_id VARCHAR(100),
  status_id VARCHAR(100),
  status_name VARCHAR(100),
  status_change_time TIMESTAMP,
  goods_category_id VARCHAR(100),
  goods_category_name VARCHAR(255),
  season_attribute_id VARCHAR(100),
  season_attribute_name VARCHAR(100),
  year_attribute_id VARCHAR(100),
  year_attribute_name VARCHAR(100),
  wave_attribute_id VARCHAR(100),
  wave_attribute_name VARCHAR(100),
  up_new_date VARCHAR(50),
  up_new_date_id VARCHAR(100),
  garment_washing_method_id VARCHAR(100),
  garment_washing_method_name VARCHAR(255),
  design_time TIMESTAMP,
  design_over_time TIMESTAMP,
  pattern_over_time TIMESTAMP,
  deliver_time TIMESTAMP,
  publish_time TIMESTAMP,
  is_publish SMALLINT,
  design_versions INTEGER DEFAULT 1,
  design_versions_name VARCHAR(100),
  design_type SMALLINT,
  copy_draft_status SMALLINT DEFAULT 0,
  imgs TEXT,
  design_size_information_imgs TEXT,
  material_info TEXT,
  material_list_type SMALLINT DEFAULT 0,
  remark TEXT,
  total_money DECIMAL(18,2),
  count INTEGER,
  create_user_id VARCHAR(100),
  create_user_name VARCHAR(255),
  operator_user_id VARCHAR(100),
  colour_ids TEXT,
  colour_names TEXT,
  colour_numbers TEXT,
  colour_names_and_numbers TEXT,
  duplicate_colour_ids TEXT,
  duplicate_colour_names TEXT,
  duplicate_colour_numbers TEXT,
  duplicate_colour_names_and_numbers TEXT,
  size_ids TEXT,
  size_names TEXT,
  duplicate_size_ids TEXT,
  duplicate_size_names TEXT,
  dynamic_data JSONB,
  gmt_create TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  gmt_modified TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  gmt_deleted TIMESTAMP,
  is_deleted SMALLINT DEFAULT 0
);

-- Indexes cho design_goods
CREATE INDEX idx_design_goods_code ON design_goods(code);
CREATE INDEX idx_design_goods_customer_id ON design_goods(customer_id);
CREATE INDEX idx_design_goods_provider_id ON design_goods(provider_id);
CREATE INDEX idx_design_goods_status_id ON design_goods(status_id);
CREATE INDEX idx_design_goods_is_deleted ON design_goods(is_deleted);
CREATE INDEX idx_design_goods_gmt_create ON design_goods(gmt_create);

-- Comments
COMMENT ON TABLE design_goods IS 'Bảng sản phẩm thiết kế';
COMMENT ON COLUMN design_goods.dynamic_data IS 'Dữ liệu động/mở rộng (JSON)';

-- ====================================================
-- Bảng: design_goods_attribute (Thuộc tính sản phẩm)
-- ====================================================
CREATE TABLE design_goods_attribute (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  design_goods_id UUID NOT NULL,
  color_id VARCHAR(100),
  color VARCHAR(100),
  color_number VARCHAR(100),
  color_type SMALLINT DEFAULT 0,
  size_id VARCHAR(100),
  size VARCHAR(100),
  size_type SMALLINT DEFAULT 0,
  custom_attributes JSONB,
  gmt_create TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  gmt_modified TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  gmt_deleted TIMESTAMP,
  is_deleted SMALLINT DEFAULT 0,
  CONSTRAINT fk_attribute_design_goods 
    FOREIGN KEY (design_goods_id) 
    REFERENCES design_goods(id) 
    ON DELETE CASCADE
);

-- Indexes cho design_goods_attribute
CREATE INDEX idx_attribute_design_goods_id ON design_goods_attribute(design_goods_id);
CREATE INDEX idx_attribute_color_id ON design_goods_attribute(color_id);
CREATE INDEX idx_attribute_size_id ON design_goods_attribute(size_id);

-- Comments
COMMENT ON TABLE design_goods_attribute IS 'Bảng thuộc tính sản phẩm (màu, size, etc.)';
COMMENT ON COLUMN design_goods_attribute.custom_attributes IS 'Thuộc tính tùy chỉnh động (fabric, pattern, etc.)';

-- ====================================================
-- Bảng: design_goods_role_user (Người dùng theo vai trò)
-- ====================================================
CREATE TABLE design_goods_role_user (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  design_goods_id UUID NOT NULL,
  user_id VARCHAR(100) NOT NULL,
  user_name VARCHAR(255) NOT NULL,
  role_type SMALLINT NOT NULL,
  gmt_create TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  gmt_modified TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  gmt_deleted TIMESTAMP,
  is_deleted SMALLINT DEFAULT 0,
  CONSTRAINT fk_role_user_design_goods 
    FOREIGN KEY (design_goods_id) 
    REFERENCES design_goods(id) 
    ON DELETE CASCADE
);

-- Indexes cho design_goods_role_user
CREATE INDEX idx_role_user_design_goods_id ON design_goods_role_user(design_goods_id);
CREATE INDEX idx_role_user_user_id ON design_goods_role_user(user_id);
CREATE INDEX idx_role_user_role_type ON design_goods_role_user(role_type);

-- Comments
COMMENT ON TABLE design_goods_role_user IS 'Bảng người dùng theo vai trò';
COMMENT ON COLUMN design_goods_role_user.role_type IS 'Loại vai trò: 1=Designer, 2=Sample Designer, 3=Sample Maker, 4=Document Maker, 5=Order Maker, 6=Craft Maker';

-- ====================================================
-- Bảng: design_goods_tag (Tags sản phẩm)
-- ====================================================
CREATE TABLE design_goods_tag (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  design_goods_id UUID NOT NULL,
  tag_id VARCHAR(100) NOT NULL,
  tag_name VARCHAR(100) NOT NULL,
  gmt_create TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  gmt_modified TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  gmt_deleted TIMESTAMP,
  is_deleted SMALLINT DEFAULT 0,
  CONSTRAINT fk_tag_design_goods 
    FOREIGN KEY (design_goods_id) 
    REFERENCES design_goods(id) 
    ON DELETE CASCADE
);

-- Indexes cho design_goods_tag
CREATE INDEX idx_tag_design_goods_id ON design_goods_tag(design_goods_id);
CREATE INDEX idx_tag_tag_id ON design_goods_tag(tag_id);

-- Comments
COMMENT ON TABLE design_goods_tag IS 'Bảng tags của sản phẩm';