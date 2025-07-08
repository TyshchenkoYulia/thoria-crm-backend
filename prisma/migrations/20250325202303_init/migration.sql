-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('unstaffed', 'staffed', 'incomplete', 'blocked', 'frozen', 'completed');

 -- CreateEnum
CREATE TYPE "target" AS ENUM ('TRAINEE', 'MENTOR', 'PARTNER');


-- CreateEnum
CREATE TYPE "LinkName" AS ENUM (
  'Slack',
  'Telegram',
  'Microsoft Teams',
  'Discord',
  'Notion',
  'Confluence',
  'Google Docs',
  'Markdown',
  'GitHub',
  'GitLab',
  'Bitbucket',
  'Azure DevOps Repos',
  'Figma',
  'Adobe XD',
  'Zeplin',
  'InVision',
  'Sketch',
  'Jira',
  'Trello',
  'ClickUp',
  'Asana',
  'TestRail',
  'Selenium',
  'Postman',
  'JMeter'
);



CREATE TABLE "role_register" (
    "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "name" VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE users (
  "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "email" VARCHAR NOT NULL UNIQUE,
  "password" VARCHAR,
  "target" "target" NOT NULL DEFAULT 'TRAINEE',
  "first_name" VARCHAR(100) NOT NULL,
  "last_name" VARCHAR(100) NOT NULL,
  "phone" VARCHAR(20) NOT NULL,
  "user_photo" VARCHAR(255),
  "linkedin" VARCHAR,
  "time_zone" INTEGER,
  "slack" VARCHAR,
  "telegram" VARCHAR,
  "schedule_start" VARCHAR NOT NULL,
  "schedule_end" VARCHAR NOT NULL,
  "user_start_date" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "is_verified" BOOLEAN DEFAULT FALSE,
  "growth_plan" TEXT,
  "experience" TEXT,
  "is_admin" BOOLEAN NOT NULL DEFAULT FALSE
);
ALTER TABLE "users" ADD CONSTRAINT "users_time_zone_fkey" FOREIGN KEY ("time_zone") REFERENCES "time_zone"("time_zone_id") ON DELETE CASCADE ON UPDATE CASCADE;


CREATE TABLE "time_zone" (
    "time_zone_id" INTEGER NOT NULL PRIMARY KEY,
    "time_zone_name" VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE "sectors" (
    "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "sector_name" VARCHAR(100) NOT NULL
);

  CREATE TABLE category_positions (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(100) UNIQUE NOT NULL
);


CREATE TABLE "positions" (
  "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "category_id" INTEGER NOT NULL,
  "position_name" VARCHAR NOT NULL UNIQUE
);

ALTER TABLE "positions"
  ADD CONSTRAINT "positions_category_id_fkey"
  FOREIGN KEY ("category_id") REFERENCES "category_positions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE skills (
  "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "skill_name" VARCHAR(100) UNIQUE NOT NULL
  );


CREATE TABLE "stakeholders" (
    "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "stakeholder_email" VARCHAR(100) NOT NULL,
    "stakeholder_first_name" VARCHAR(100) NOT NULL,
    "stakeholder_last_name" VARCHAR(100) NOT NULL,
    "stakeholder_phone" VARCHAR(20) NOT NULL
   
);

CREATE TABLE projects (
  "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "project_name" VARCHAR(100) NOT NULL,
  "project_photo" VARCHAR(100),
  "short_description" VARCHAR(100),
  "description" TEXT,
  "goals" TEXT[] NOT NULL,
  "project_start_date" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "deadline" TIMESTAMP,
  "project_status" "ProjectStatus" NOT NULL,
  "sector_id" INTEGER NOT NULL,
  "links" TEXT[]
);

ALTER TABLE "projects" 
  ADD CONSTRAINT "projects_sector_id_fkey" 
  FOREIGN KEY ("sector_id") REFERENCES "sectors"("id") 
  ON DELETE CASCADE
  ON UPDATE CASCADE;


CREATE TABLE demos (
  "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "demo_date" TIMESTAMP NOT NULL,
  "demo_time" VARCHAR NOT NULL,
  "meeting_link" VARCHAR NOT NULL,
  "project_id" INTEGER NOT NULL
);

ALTER TABLE "demos"
ADD CONSTRAINT "fk_demos_project"
FOREIGN KEY ("project_id") REFERENCES "projects"("id")
ON DELETE CASCADE
ON UPDATE CASCADE;

CREATE TABLE "reviews" (
    "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "review_text" TEXT NOT NULL,
    "authorId" INTEGER NOT NULL,
    "reviewedUserId" INTEGER NOT NULL,
    CONSTRAINT "reviews_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "reviews" ADD CONSTRAINT "authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "reviews" ADD CONSTRAINT "reviewedUserId_fkey" FOREIGN KEY ("reviewedUserId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "projectPosition" (
  "project_id"       INTEGER NOT NULL,
  "position_id"      INTEGER NOT NULL,
  "position_total"   INTEGER NOT NULL DEFAULT 1,
  "position_current" INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY ("project_id", "position_id"),
  FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY ("position_id") REFERENCES "positions"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "userProjectPosition" ( 
  "user_id"     INTEGER NOT NULL,
  "project_id"  INTEGER NOT NULL,
  "position_id" INTEGER NOT NULL,

  PRIMARY KEY ("user_id", "project_id", "position_id")
);
ALTER TABLE "userProjectPosition" 
ADD CONSTRAINT "userProjectPosition_user_id_fkey"
FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE;

ALTER TABLE "userProjectPosition" 
ADD CONSTRAINT "userProjectPosition_project_id_fkey"
FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE;

ALTER TABLE "userProjectPosition" 
ADD CONSTRAINT "userProjectPosition_position_id_fkey"
FOREIGN KEY ("position_id") REFERENCES "positions"("id") ON DELETE CASCADE;

ALTER TABLE "userProjectPosition" 
ADD CONSTRAINT "userProjectPosition_project_position_fkey"
FOREIGN KEY ("project_id", "position_id") REFERENCES "projectPosition"("project_id", "position_id") ON DELETE CASCADE;

CREATE TABLE position_skills (
  "position_id" INTEGER NOT NULL,
  "skill_id" INTEGER NOT NULL,
  CONSTRAINT "position_skills" PRIMARY KEY ("position_id", "skill_id")
 );
 ALTER TABLE "position_skills"
ADD CONSTRAINT "fk_position_skills_position"
FOREIGN KEY ("position_id") REFERENCES "positions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "position_skills"
ADD CONSTRAINT "fk_position_skills_skill"
FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;


CREATE TABLE "projectPosition" (
  "project_id"       INTEGER NOT NULL,
  "position_id"      INTEGER NOT NULL,
  "position_total"   INTEGER NOT NULL DEFAULT 0,
  "position_current" INTEGER NOT NULL DEFAULT 0,

  PRIMARY KEY ("project_id", "position_id")
);
ALTER TABLE "projectPosition"
ADD CONSTRAINT "projectPosition_project_id_fkey"
FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "projectPosition"
ADD CONSTRAINT "projectPosition_position_id_fkey"
FOREIGN KEY ("position_id") REFERENCES "positions"("id") ON DELETE CASCADE ON UPDATE CASCADE;


CREATE TABLE "projectPositionSkills" (
  "project_id"  INTEGER NOT NULL,
  "position_id" INTEGER NOT NULL,
  "skill_id"    INTEGER NOT NULL,
  PRIMARY KEY ("project_id", "position_id", "skill_id")
);

ALTER TABLE "projectPositionSkills"
ADD CONSTRAINT "projectPositionSkills_project_position_fkey"
FOREIGN KEY ("project_id", "position_id") REFERENCES "projectPosition"("project_id", "position_id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "projectPositionSkills"
ADD CONSTRAINT "projectPositionSkills_skill_id_fkey"
FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "_DemoToUser" (
    "demo_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    CONSTRAINT "_DemoToUser_pkey" PRIMARY KEY ("demo_id", "user_id")
);
ALTER TABLE "_DemoToUser" ADD CONSTRAINT "_DemoToUser_demo_id_fkey" FOREIGN KEY ("demo_id") REFERENCES "demos"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_DemoToUser" ADD CONSTRAINT "_DemoToUser_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "_ProjectToStakeholder" (
  "project_id" INTEGER NOT NULL,
  "stakeholder_id" INTEGER NOT NULL,
  CONSTRAINT "_ProjectToStakeholder_pkey" PRIMARY KEY ("project_id", "stakeholder_id")
);
ALTER TABLE "_ProjectToStakeholder" ADD CONSTRAINT "_ProjectToStakeholder_stakeholder_id_fkey" FOREIGN KEY ("stakeholder_id") REFERENCES "stakeholders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "_SkillToUser" (
  "skill_id" INTEGER NOT NULL,
  "user_id" INTEGER NOT NULL,
  CONSTRAINT "_SkillToUser_pkey" PRIMARY KEY ("skill_id", "user_id")
);

ALTER TABLE "_SkillToUser" ADD CONSTRAINT "_SkillToUser_skill_id_fkey" FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_SkillToUser" ADD CONSTRAINT "_SkillToUser_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "_RoleRegisterToUser" (
   "role_id" INTEGER NOT NULL,
   "user_id" INTEGER NOT NULL,
   CONSTRAINT "_RoleRegisterToUser_pkey" PRIMARY KEY ("role_id", "user_id")
);
ALTER TABLE "_RoleRegisterToUser" 
  ADD CONSTRAINT "_RoleRegisterToUser_user_id_fkey" 
  FOREIGN KEY ("user_id") REFERENCES "users"("id") 
  ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "_RoleRegisterToUser" 
  ADD CONSTRAINT "_RoleRegisterToUser_role_id_fkey" 
  FOREIGN KEY ("role_id") REFERENCES "role_register"("id") 
  ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "_UserPosition" (
   "user_id" INTEGER NOT NULL,
   "position_id" INTEGER NOT NULL,
   CONSTRAINT "_UserPosition_pkey" PRIMARY KEY ("user_id", "position_id")
);

ALTER TABLE "_UserPosition"
  ADD CONSTRAINT "_UserPosition_user_id_fkey"
  FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "_UserPosition"
  ADD CONSTRAINT "_UserPosition_position_id_fkey"
  FOREIGN KEY ("position_id") REFERENCES "positions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "activity_log" (
  "id" SERIAL PRIMARY KEY,
  "action_type" TEXT,
  "related_entity" INTEGER NOT NULL,
  "related_id" INTEGER NOT NULL,
  "action_timestamp" TIMESTAMPTZ DEFAULT NOW(),
  "metadata" TEXT,
  "user_id" INTEGER NOT NULL,
  CONSTRAINT "fk_activity_log_user" FOREIGN KEY ("user_id") REFERENCES "users"("id")
);

CREATE TABLE project_links (
  "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "url" TEXT NOT NULL,
  "name" "LinkName" NOT NULL,
  "project_id" INTEGER NOT NULL,
  "is_main" BOOLEAN, 
  "comment"    VARCHAR(100)
);
ALTER TABLE "project_links"
  ADD CONSTRAINT "fk_project" FOREIGN KEY ("project_id")
  REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateIndex
CREATE INDEX idx_positions_category_id ON "positions"("category_id");

  -- CreateIndex
CREATE INDEX idx_position_skills_position_id ON "position_skills"("position_id");

-- CreateIndex
CREATE INDEX idx_project_link_category ON "project_links" ("name");

-- CreateIndex
CREATE INDEX "projects_project_name_idx" ON "projects"("project_name");

-- CreateIndex
CREATE UNIQUE INDEX "positions_position_name_key" ON "positions"("position_name");

-- CreateIndex
CREATE UNIQUE INDEX "sectors_sector_name_key" ON "sectors"("sector_name");

-- CreateIndex
CREATE UNIQUE INDEX "stakeholders_email_key" ON "stakeholders"("stakeholder_email");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_first_name_idx" ON "users"("first_name");

-- CreateIndex
CREATE INDEX "users_last_name_idx" ON "users"("last_name");

-- CreateIndex
CREATE UNIQUE INDEX "skills_skill_name_key" ON "skills"("skill_name");

-- CreateIndex
CREATE UNIQUE INDEX "role_register_role_name_key" ON "role_register"("name");

-- CreateIndex
CREATE INDEX "_DemoToUser_user_id_idx" ON "_DemoToUser"("user_id");

-- CreateIndex
CREATE INDEX "_ProjectToStakeholder_stakeholder_id_idx" ON "_ProjectToStakeholder"("stakeholder_id");

-- CreateIndex
CREATE INDEX "_ProjectToSkill_skill_id_idx" ON "_ProjectToSkill"("skill_id");

-- CreateIndex
CREATE INDEX "_SkillToUser_user_id_idx" ON "_SkillToUser"("user_id");

-- CreateIndex
CREATE INDEX "_RoleRegisterToUser_user_id_idx" ON "_RoleRegisterToUser"("user_id");
