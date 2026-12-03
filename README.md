# IssueFlow — full-stack issue tracker
A personal portfolio project. Angular UI → Spring Boot REST API → JPA/H2.
## Run
Prerequisites: Java 17+, Maven 3.9+, Node 20+, npm.
1. In backend: mvn spring-boot:run
2. In frontend: npm install && npm start
3. Open http://localhost:4200.
Run backend tests with mvn test. Alternatively run docker compose up --build and open http://localhost:8080.
The board is initially empty. Add an issue, change priority/status, edit, filter or delete it. H2 data persists in backend/data (Docker volume in Compose).
API: GET/POST /api/issues; PUT/DELETE /api/issues/{id}. JSON: title, description, priority (LOW/MEDIUM/HIGH), status (TODO/IN_PROGRESS/DONE).
Design decisions: DTO validation, Spring Data repository, HTTP status codes, single database for simplicity. Next steps: authentication, PostgreSQL, pagination, optimistic locking and CI. Local development only; no multi-user access control.
## Publish to GitHub
Extract this ZIP into a folder, create an empty repository named issue-flow, then commit the extracted files and push to your repository. A CI workflow builds Angular and runs backend integration tests. Do not commit generated node_modules, target, or database files.

