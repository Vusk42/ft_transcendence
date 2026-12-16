COMPOSE = docker compose

all: check-env
	$(COMPOSE) up -d --build

check-env:
	@test -f .env || { echo "Missing .env file: run 'cp .env.example .env' and fill in the values."; exit 1; }

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f

logs-frontend:
	$(COMPOSE) logs -f frontend

clean:
	$(COMPOSE) down -v --remove-orphans

re: clean all

.PHONY: all check-env down logs clean re
