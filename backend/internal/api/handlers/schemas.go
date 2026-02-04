package handlers

import (
	"encoding/json"
	"net/http"

	"github.com/go-chi/chi/v5"
)

// Schema Registry handlers

func ListSubjects(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - list subjects from Schema Registry
	json.NewEncoder(w).Encode([]string{})
}

func GetSchemaVersions(w http.ResponseWriter, r *http.Request) {
	subject := chi.URLParam(r, "subject")
	// TODO: Implement - get schema versions
	json.NewEncoder(w).Encode(map[string]interface{}{
		"subject":  subject,
		"versions": []int{},
	})
}

func GetSchemaById(w http.ResponseWriter, r *http.Request) {
	id := chi.URLParam(r, "id")
	// TODO: Implement - get schema by ID
	json.NewEncoder(w).Encode(map[string]string{"id": id})
}
