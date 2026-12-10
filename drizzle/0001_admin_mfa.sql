CREATE TABLE `admin_mfa_challenges` (
	`id` varchar(36) NOT NULL,
	`token_hash` varchar(64) NOT NULL,
	`admin_user_id` bigint unsigned NOT NULL,
	`purpose` enum('verify','enroll') NOT NULL,
	`pending_secret_encrypted` varchar(255),
	`attempts` int NOT NULL DEFAULT 0,
	`expires_at` datetime NOT NULL,
	`consumed_at` datetime,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `admin_mfa_challenges_id` PRIMARY KEY(`id`),
	CONSTRAINT `admin_mfa_challenges_token_hash_unique` UNIQUE(`token_hash`)
);
--> statement-breakpoint
CREATE TABLE `admin_recovery_codes` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`admin_user_id` bigint unsigned NOT NULL,
	`code_hash` varchar(64) NOT NULL,
	`used_at` datetime,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `admin_recovery_codes_id` PRIMARY KEY(`id`),
	CONSTRAINT `admin_recovery_codes_hash_unique` UNIQUE(`code_hash`)
);
--> statement-breakpoint
ALTER TABLE `admin_users` ADD `totp_secret_encrypted` varchar(255);--> statement-breakpoint
ALTER TABLE `admin_users` ADD `totp_enabled_at` datetime;--> statement-breakpoint
ALTER TABLE `admin_users` ADD `totp_last_step` bigint unsigned;--> statement-breakpoint
ALTER TABLE `admin_mfa_challenges` ADD CONSTRAINT `admin_mfa_challenges_admin_user_id_admin_users_id_fk` FOREIGN KEY (`admin_user_id`) REFERENCES `admin_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `admin_recovery_codes` ADD CONSTRAINT `admin_recovery_codes_admin_user_id_admin_users_id_fk` FOREIGN KEY (`admin_user_id`) REFERENCES `admin_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `admin_mfa_challenges_user_idx` ON `admin_mfa_challenges` (`admin_user_id`);--> statement-breakpoint
CREATE INDEX `admin_mfa_challenges_expires_idx` ON `admin_mfa_challenges` (`expires_at`);--> statement-breakpoint
CREATE INDEX `admin_recovery_codes_user_idx` ON `admin_recovery_codes` (`admin_user_id`);