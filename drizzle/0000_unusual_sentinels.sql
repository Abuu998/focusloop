CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`start_time` integer NOT NULL,
	`end_time` integer,
	`date` text NOT NULL,
	`duration` integer
);
--> statement-breakpoint
CREATE TABLE `settings` (
	`id` text PRIMARY KEY NOT NULL,
	`daily_goal_minutes` integer NOT NULL,
	`active_session_id` text
);
