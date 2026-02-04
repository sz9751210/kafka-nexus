package handlers

import (
	"encoding/json"
	"net/http"

	"github.com/go-chi/chi/v5"
)

// Broker handlers

func ListBrokers(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - get from Kafka Admin API
	json.NewEncoder(w).Encode(map[string]interface{}{
		"brokers": []interface{}{},
	})
}

func GetBroker(w http.ResponseWriter, r *http.Request) {
	brokerId := chi.URLParam(r, "brokerId")
	// TODO: Implement - get broker details with metrics
	json.NewEncoder(w).Encode(map[string]string{"id": brokerId})
}
