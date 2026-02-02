.PHONY: run build clean dev

# Lancer le serveur en mode développement
run:
	go run main.go

# Compiler le serveur
build:
	go build -o bilanis-proprete main.go

# Lancer le serveur compilé
start: build
	./bilanis-proprete

# Nettoyer les fichiers compilés
clean:
	rm -f bilanis-proprete main

# Mode développement avec rechargement automatique (nécessite air)
dev:
	@if command -v air > /dev/null; then \
		air; \
	else \
		echo "⚠️  'air' n'est pas installé. Installation..."; \
		go install github.com/cosmtrek/air@latest; \
		air; \
	fi

# Installer les dépendances de développement
install-dev:
	go install github.com/cosmtrek/air@latest
