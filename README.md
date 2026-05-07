# Asterisk Docker Compose Project

This project contains:

- `docker-compose.yml` for Asterisk, PostgreSQL, and a React frontend
- `configs/` folder with sample Asterisk configuration files
- `frontend/` folder with a React app using Vite

## Run the project

1. From the project root:
   ```bash
   docker compose up --build
   ```

2. Open the frontend in your browser at `http://localhost:3000`.

3. Asterisk SIP and HTTP ports are exposed as:
   - SIP UDP: `5060`
   - SIP TCP: `5061`
   - Asterisk HTTP: `8088`

## Notes

- PostgreSQL is used for Asterisk database connectivity.
- Asterisk config files are mounted from `./configs`.
- The frontend is a React app served from a Docker container.
