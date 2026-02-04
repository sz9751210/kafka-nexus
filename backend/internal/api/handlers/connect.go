package handlers

import (
	"encoding/json"
	"net/http"

	"github.com/go-chi/chi/v5"
)

// Kafka Connect handlers

func ListConnectors(w http.ResponseWriter, r *http.Request) {
	status := r.URL.Query().Get("status")
	_ = status

	// TODO: Implement - list connectors from Kafka Connect REST API
	json.NewEncoder(w).Encode(map[string]interface{}{
		"connectors": []interface{}{},
	})
}

func CreateConnector(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Name   string            `json:"name"`
		Config map[string]string `json:"config"`
	}

	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// TODO: Implement - create connector via Kafka Connect REST API
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]string{"name": req.Name})
}

func GetConnector(w http.ResponseWriter, r *http.Request) {
	connectorName := chi.URLParam(r, "connectorName")
	// TODO: Implement - get connector details
	json.NewEncoder(w).Encode(map[string]string{"name": connectorName})
}

func UpdateConnector(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - update connector config
	w.WriteHeader(http.StatusOK)
}

func DeleteConnector(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - delete connector
	w.WriteHeader(http.StatusNoContent)
}

func PauseConnector(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - pause connector
	w.WriteHeader(http.StatusOK)
}

func ResumeConnector(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - resume connector
	w.WriteHeader(http.StatusOK)
}

func RestartConnector(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - restart connector
	w.WriteHeader(http.StatusOK)
}
