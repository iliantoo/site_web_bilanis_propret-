package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
)

func main() {
	// Port par défaut
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	// Servir les fichiers statiques
	fs := http.FileServer(http.Dir("."))
	http.Handle("/", fs)

	// Démarrer le serveur
	addr := ":" + port
	fmt.Printf("🚀 Serveur démarré sur http://localhost%s\n", addr)
	fmt.Println("📁 Répertoire servi:", getCurrentDir())
	fmt.Println("⏹️  Appuyez sur Ctrl+C pour arrêter")

	if err := http.ListenAndServe(addr, nil); err != nil {
		log.Fatal(err)
	}
}

func getCurrentDir() string {
	dir, err := os.Getwd()
	if err != nil {
		return "."
	}
	return dir
}
