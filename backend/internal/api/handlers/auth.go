package handlers

import (
	"encoding/json"
	"net/http"
)

// Auth handlers

func Login(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Provider    string            `json:"provider"` // local, oidc
		Credentials map[string]string `json:"credentials"`
	}

	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// TODO: Implement - authenticate user and generate JWT
	json.NewEncoder(w).Encode(map[string]interface{}{
		"accessToken":  "mock-token",
		"refreshToken": "mock-refresh",
		"expiresIn":    3600,
		"user": map[string]interface{}{
			"id":    "user-1",
			"email": "admin@example.com",
			"roles": []string{"admin"},
		},
	})
}

func Logout(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - invalidate token
	w.WriteHeader(http.StatusNoContent)
}

func GetCurrentUser(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - get current user from JWT
	json.NewEncoder(w).Encode(map[string]interface{}{
		"id":    "user-1",
		"email": "admin@example.com",
		"roles": []string{"admin"},
	})
}
