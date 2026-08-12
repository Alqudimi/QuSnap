# Project documentation

## Overview

QuSnap is a TypeScript web application organized into client, server, and shared code. The repository includes Vite/Tailwind configuration, Drizzle configuration, a package lockfile, and a server-side entry point.

## Development

Install the JavaScript dependencies with `npm install`, then use the development script in `package.json`. Use the project's type-check and build scripts before publishing a deployment artifact.

## Data and configuration

Review `drizzle.config.ts`, `server/`, and `shared/` for database and API contracts. Store secrets in environment variables and document schema changes alongside migrations or deployment steps.
