CREATE TABLE IF NOT EXISTS `mst_user` (
  `id_user` VARCHAR(20) NOT NULL COMMENT 'User ID/Login',
  `name` VARCHAR(100) NOT NULL COMMENT 'Searchable Name',
  `company_id` VARCHAR(5) NOT NULL DEFAULT '01' COMMENT 'Multitenancy',
  `email` VARCHAR(100) NULL,
  `status` CHAR(1) NOT NULL DEFAULT 'A' COMMENT 'A=Active, I=Inactive',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_user`, `company_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `mst_branch` (
    `company_id` VARCHAR(5) NOT NULL,
    `branch_code` VARCHAR(5) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `address` VARCHAR(255) NULL,
    `phone` VARCHAR(20) NULL,
    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`company_id`, `branch_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed data
INSERT IGNORE INTO `mst_user` (`id_user`, `name`, `status`) VALUES 
('ADMIN', 'Administrator', 'A'),
('USER1', 'Test User', 'A');

INSERT IGNORE INTO `mst_branch` (`company_id`, `branch_code`, `name`) VALUES 
('01', 'HQ', 'Headquarters'),
('01', 'B01', 'Branch 01');
