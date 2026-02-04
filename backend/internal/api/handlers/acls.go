package handlers

import (
	"encoding/json"
	"net/http"
)

// ACL handlers

func ListACLs(w http.ResponseWriter, r *http.Request) {
	principal := r.URL.Query().Get("principal")
	resourceType := r.URL.Query().Get("resourceType")

	_ = principal
	_ = resourceType

	// TODO: Implement - list ACLs from Kafka
	json.NewEncoder(w).Encode(map[string]interface{}{
		"acls": []interface{}{},
	})
}

func CreateACL(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Principal    string `json:"principal"`
		ResourceType string `json:"resourceType"`
		ResourceName string `json:"resourceName"`
		PatternType  string `json:"patternType"`
		Operation    string `json:"operation"`
		Permission   string `json:"permission"`
		Host         string `json:"host"`
	}

	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// TODO: Implement - create ACL
	w.WriteHeader(http.StatusCreated)
}

func DeleteACL(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - delete ACL
	w.WriteHeader(http.StatusNoContent)
}
