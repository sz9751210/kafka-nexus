package handlers

import (
	"encoding/json"
	"net/http"

	"github.com/go-chi/chi/v5"
)

// Consumer Group handlers

func ListConsumerGroups(w http.ResponseWriter, r *http.Request) {
	search := r.URL.Query().Get("search")
	status := r.URL.Query().Get("status")

	// TODO: Implement - list consumer groups with lag
	_ = search
	_ = status

	json.NewEncoder(w).Encode(map[string]interface{}{
		"consumerGroups": []interface{}{},
	})
}

func GetConsumerGroup(w http.ResponseWriter, r *http.Request) {
	groupId := chi.URLParam(r, "groupId")
	// TODO: Implement - get consumer group details with lag per partition
	json.NewEncoder(w).Encode(map[string]string{"groupId": groupId})
}

func ResetOffsets(w http.ResponseWriter, r *http.Request) {
	groupId := chi.URLParam(r, "groupId")

	var req struct {
		Strategy   string   `json:"strategy"` // to_earliest, to_latest, to_datetime, shift_by
		Value      string   `json:"value"`
		Topics     []string `json:"topics"`
		Partitions []int    `json:"partitions"`
		DryRun     bool     `json:"dryRun"`
	}

	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// TODO: Implement - reset offsets with dry-run support
	_ = groupId

	json.NewEncoder(w).Encode(map[string]interface{}{
		"dryRun":  req.DryRun,
		"changes": []interface{}{},
	})
}

func DeleteConsumerGroup(w http.ResponseWriter, r *http.Request) {
	// TODO: Implement - delete consumer group
	w.WriteHeader(http.StatusNoContent)
}
