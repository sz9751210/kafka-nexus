package handlers

import (
	"encoding/json"
	"net/http"

	"github.com/go-chi/chi/v5"
)

// Cluster handlers

func ListClusters(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - fetch from database
	json.NewEncoder(w).Encode(map[string]interface{}{
		"clusters": []interface{}{},
	})
}

func CreateCluster(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement
	w.WriteHeader(http.StatusCreated)
}

func GetCluster(w http.ResponseWriter, r *http.Request) {
	clusterId := chi.URLParam(r, "clusterId")
	// TODO: Implement
	json.NewEncoder(w).Encode(map[string]string{"id": clusterId})
}

func UpdateCluster(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement
	w.WriteHeader(http.StatusOK)
}

func DeleteCluster(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement
	w.WriteHeader(http.StatusNoContent)
}
