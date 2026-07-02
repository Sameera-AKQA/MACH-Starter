1. In this folder
The seed/kontentai directory is set up as a standalone Node/TypeScript project for migrations

- package.json (with scripts, dependencies, and devDependencies)
- tsconfig.json (TypeScript config for migration scripts)
- .eslintrc.json (ESLint config for TypeScript/Node)


1. How to use

Copy .env.template to .env, or create a new .env file with the required environment variable values.
Run `yarn install` to install all dependencies.
Use `yarn build` to compile your migration scripts.
Use `yarn lint` to check for linting issues.
Use `yarn migrate:models` to run all content model migrations. 
Use `yarn migrate:content` to run migrations to add content.
Note: Ensure to update the correct languages before running this command. The default language cannot be updated through the script and must be set manually.