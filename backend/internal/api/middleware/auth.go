package middleware

import (
	"context"
	"net/http"
	"strings"

	"github.com/go-chi/chi/v5"
)

type contextKey string

const (
	UserContextKey    contextKey = "user"
	ClusterContextKey contextKey = "cluster"
)

// Auth middleware validates JWT tokens
func Auth(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Skip auth for login endpoint
		if strings.HasPrefix(r.URL.Path, "/api/v1/auth/login") {
			next.ServeHTTP(w, r)
			return
		}

		authHeader := r.Header.Get("Authorization")
		if authHeader == "" {
			// For development, allow requests without auth
			// TODO: In production, return 401
			next.ServeHTTP(w, r)
			return
		}

		// Extract Bearer token
		parts := strings.Split(authHeader, " ")
		if len(parts) != 2 || parts[0] != "Bearer" {
			http.Error(w, `{"error":"Invalid authorization header"}`, http.StatusUnauthorized)
			return
		}

		token := parts[1]

		// TODO: Validate JWT token
		_ = token

		// Add user to context
		ctx := context.WithValue(r.Context(), UserContextKey, map[string]interface{}{
			"id":    "user-1",
			"email": "admin@example.com",
			"roles": []string{"admin"},
		})

		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

// ClusterContext middleware adds cluster ID to context
func ClusterContext(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		clusterId := chi.URLParam(r, "clusterId")

		// Also check header for cluster ID
		if headerClusterId := r.Header.Get("X-Cluster-Id"); headerClusterId != "" {
			clusterId = headerClusterId
		}

		if clusterId == "" {
			http.Error(w, `{"error":"Cluster ID required"}`, http.StatusBadRequest)
			return
		}

		// TODO: Validate cluster exists and user has access
		ctx := context.WithValue(r.Context(), ClusterContextKey, clusterId)

		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

// GetUser extracts user from context
func GetUser(ctx context.Context) map[string]interface{} {
	user, _ := ctx.Value(UserContextKey).(map[string]interface{})
	return user
}

// GetClusterID extracts cluster ID from context
func GetClusterID(ctx context.Context) string {
	clusterId, _ := ctx.Value(ClusterContextKey).(string)
	return clusterId
}
