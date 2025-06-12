-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('unstaffed', 'staffed', 'blocked', 'frozen', 'completed');

-- CreateEnum
CREATE TYPE "CategoryPosition" AS ENUM ('Development', ' Management', 'Design ', 'Marketing', 'Others');
  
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

-- CreateEnum
CREATE TYPE positions_development AS ENUM (
  'Software Engineer',
  'Front-end Developer',
  'Back-end Developer',
  'Full-stack Developer',
  'Mobile Developer',
  'Game Developer',
  'DevOps Engineer',
  'Data Engineer',
  'Data Scientist',
  'AI Engineer',
  'Cybersecurity Engineer',
  'Network Engineer',
  'Database Administrator',
  'System Administrator',
  'QA Engineer',
  'Blockchain Developer',
  'AR/VR Developer',
  'Tech Lead',
  'Software Architect'
)
-- CreateEnum 
CREATE TYPE positions_management AS ENUM  (
  'Project Manager',
  'Product Manager',
  'Scrum Master',
  'Business Analyst'
)

-- CreateEnum 
CREATE TYPE positions_design AS ENUM  ('UI/UX Designer', 'Graphic Designer')

-- CreateEnum
CREATE TYPE positions_marketing AS ENUM  (  
  'Sales Manager',
  'Marketing Manager',
  'SEO Specialist',
  'SMM Manager',
  'Affiliate Manager',
  'Account Manager'
)
-- CreateEnum 
CREATE TYPE positions_others AS ENUM  ( 
 'Legal Counsel',
  'Finance Manager',
  'Technical Writer',
  'HR Manager'
)

CREATE TYPE positions_skills_development AS ENUM (
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'React',
  'Vue.js',
  'Angular',
  'Node.js',
  'Express.js',
  'Python',
  'Django',
  'Flask',
  'Java',
  'Spring Boot',
  'C#',
  '.NET',
  'PHP',
  'Laravel',
  'Go',
  'Rust',
  'C++',
  'SQL',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'GCP',
  'Linux',
  'Git',
  'CI/CD',
  'Unit Testing',
  'Integration Testing',
  'REST API',
  'GraphQL',
  'Microservices',
  'Security Best Practices'
);

CREATE TYPE positions_skills_others AS ENUM (
  -- Legal Counsel
  'Corporate Law',
  'Contract Negotiation',
  'Regulatory Compliance',
  'Intellectual Property',
  'Legal Writing',
  'Litigation',
  'Risk Management',
  'Mergers and Acquisitions',
  'Privacy Law',
  'Labor Law',
  
  -- Finance Manager
  'Financial Analysis',
  'Budgeting',
  'Forecasting',
  'Financial Reporting',
  'Accounting Standards (IFRS/GAAP)',
  'Cost Analysis',
  'Financial Modeling',
  'Cash Flow Management',
  'Internal Controls',
  'Taxation',

  -- Technical Writer
  'Technical Writing',
  'Documentation',
  'API Documentation',
  'User Manuals',
  'Information Architecture',
  'Content Management Systems (CMS)',
  'Markdown',
  'Version Control (Git)',
  'Research Skills',
  'Editing and Proofreading',

  -- HR Manager
  'Recruitment',
  'Onboarding',
  'Employee Relations',
  'Performance Management',
  'Compensation and Benefits',
  'HR Compliance',
  'Training and Development',
  'Labor Law',
  'Conflict Resolution',
  'HRIS Systems'
);

CREATE TYPE positions_skills_marketing AS ENUM (
  'SEO',
  'Google Analytics',
  'Google Ads',
  'Facebook Ads',
  'Content Marketing',
  'Copywriting',
  'Email Marketing',
  'Social Media Marketing',
  'Affiliate Marketing',
  'Influencer Marketing',
  'Marketing Automation',
  'CRM Systems',
  'Brand Management',
  'Market Research',
  'Conversion Rate Optimization (CRO)'
);

CREATE TYPE positions_skills_management AS ENUM (
  'Project Management',
  'Agile',
  'Scrum',
  'Kanban',
  'Risk Management',
  'Team Leadership',
  'Stakeholder Management',
  'Budget Management',
  'Time Management',
  'Communication Skills',
  'Negotiation',
  'Conflict Resolution',
  'Strategic Planning',
  'Business Analysis',
  'Requirement Gathering'
);

CREATE TYPE positions_skills_design AS ENUM ( 
  'Figma',
  'Adobe XD',
  'Sketch',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Prototyping',
 'User Research',
  'UX Writing',
  'Usability Testing',
  'Responsive Design',
  'Typography',
  'Color Theory',
  'Design Systems',
  'Accessibility'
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

CREATE TABLE "positions" (
  "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "category" "CategoryPosition" NOT NULL,
  "position_name" VARCHAR NOT NULL UNIQUE,
  "position_total" INT NOT NULL DEFAULT 1,
  "position_current" INT NOT NULL DEFAULT 0
  
  -- CHECK обмеження для валідації по категорії (опційно)
  CHECK (
    (category = 'Development' AND position_name::positions_development IS NOT NULL) OR
    (category = 'Management' AND position_name::positions_management IS NOT NULL) OR
    (category = 'Design' AND position_name::positions_design IS NOT NULL) OR
    (category = 'Marketing' AND position_name::positions_marketing IS NOT NULL) OR
    (category = 'Others' AND position_name::positions_others IS NOT NULL)
  )
);

CREATE TABLE skills (
  "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "skill_name" VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE "stakeholders" (
    "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "stakeholder_email" VARCHAR(100) NOT NULL,
    "stakeholder_first_name" VARCHAR(100) NOT NULL,
    "stakeholder_last_name" VARCHAR(100) NOT NULL,
    "stakeholder_phone" VARCHAR(20) NOT NULL,
   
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
  ON DELETE RESTRICT ON UPDATE CASCADE;


CREATE TABLE demos (
  "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "demo_date" TIMESTAMP NOT NULL,
  "demo_time" VARCHAR NOT NULL,
  "meeting_link" VARCHAR NOT NULL,
  "project_id" INTEGER NOT NULL,
  CONSTRAINT "demos_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "demos" ADD CONSTRAINT "fk_demos_project" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE TABLE "reviews" (
    "id" INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    "review_text" TEXT NOT NULL,
    "authorId" INTEGER NOT NULL,
    "reviewedUserId" INTEGER NOT NULL,
    CONSTRAINT "reviews_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "reviews" ADD CONSTRAINT "authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "reviews" ADD CONSTRAINT "reviewedUserId_fkey" FOREIGN KEY ("reviewedUserId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE TABLE "_UserProject" (
    "user_id" INTEGER NOT NULL,
    "project_id" INTEGER NOT NULL,
    CONSTRAINT "_UserProject_pkey" PRIMARY KEY ("user_id", "project_id")
);

ALTER TABLE "_UserProject" ADD CONSTRAINT "_UserProject_user_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "_UserProject" ADD CONSTRAINT "_UserProject_project_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE TABLE project_position (
  "project_id" INTEGER NOT NULL,
  "position_id" INTEGER NOT NULL,
  CONSTRAINT "project_position_pkey" PRIMARY KEY ("project_id", "position_id")
);

ALTER TABLE "project_position" ADD CONSTRAINT "project_position_project_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "project_position" ADD CONSTRAINT "project_position_position_fkey" FOREIGN KEY ("position_id") REFERENCES "positions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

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

ALTER TABLE "_ProjectToStakeholder" ADD CONSTRAINT "_ProjectToStakeholder_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_ProjectToStakeholder" ADD CONSTRAINT "_ProjectToStakeholder_stakeholder_id_fkey" FOREIGN KEY ("stakeholder_id") REFERENCES "stakeholders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "_ProjectToSkill" (
  "project_id" INTEGER NOT NULL,
  "skill_id" INTEGER NOT NULL,
  CONSTRAINT "_ProjectToSkill_pkey" PRIMARY KEY ("project_id", "skill_id")
);
ALTER TABLE "_ProjectToSkill" ADD CONSTRAINT "_ProjectToSkill_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_ProjectToSkill" ADD CONSTRAINT "_ProjectToSkill_skill_id_fkey" FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE position_skills (
  "position_id" INTEGER NOT NULL,
  "skill_id" INTEGER NOT NULL,
  CONSTRAINT "position_skills" PRIMARY KEY ("position_id", "skill_id"),
  FOREIGN KEY ("position_id") REFERENCES "positions"("id") ON DELETE CASCADE,
  FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE
);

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

ALTER TABLE "_RoleRegisterToUser" ADD CONSTRAINT "_RoleRegisterToUser_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "role_register"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_RoleRegisterToUser" ADD CONSTRAINT "_RoleRegisterToUser_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "_UserPosition" (
   "user_id" INTEGER NOT NULL,
   "position_id" INTEGER NOT NULL,
   CONSTRAINT "_UserPosition_pkey" PRIMARY KEY ("user_id", "position_id")
);

ALTER TABLE "_UserPosition" ADD CONSTRAINT "_UserPosition_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "_UserPosition" ADD CONSTRAINT "_UserPosition_position_id_fkey" FOREIGN KEY ("position_id") REFERENCES "positions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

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
  "id" INTEGER NOT NULL PRIMARY KEY,
  "url" TEXT NOT NULL,
  "name" "LinkName" NOT NULL,
  "project_id" INTEGER NOT NULL,
  "is_main" BOOLEAN, 
  "comment"    VARCHAR(100),
  CONSTRAINT "fk_project" FOREIGN KEY ("project_id") REFERENCES "projects"("id")
);

-- CreateIndex
CREATE INDEX idx_project_link_category ON "project_links" ("name");

-- CreateIndex
CREATE INDEX "projects_project_name_idx" ON "projects"("project_name");

-- CreateIndex
CREATE UNIQUE INDEX "positions_position_name_key" ON "positions"("position_name");

-- CreateIndex
CREATE INDEX "positions_category_idx" ON "positions"("category");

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

