export const monitorSchema = {
  type: "object",
  properties: {
    id: { type: "number" },
    name: { type: "string" },
    type: { type: "string" },
    query: { type: "string" },
    message: { type: "string" },
    tags: { type: "array", items: { type: "string" } },
    options: { type: "object" },
    created: { type: "string" },
    created_at: { type: "number" },
    modified: { type: "string" },
    creator: { type: "object" },
    overall_state: { type: "string" },
    overall_state_modified: { type: "string" },
    priority: { type: "number" },
    multi: { type: "boolean" },
    org_id: { type: "number" },
    draft_status: { type: "string" },
    matching_downtimes: { type: "array", items: { type: "object" } },
  },
};

export const monitorListSchema = {
  type: "array",
  items: monitorSchema,
};

export const deletedMonitorSchema = {
  type: "object",
  properties: {
    deleted_monitor_id: { type: "number" },
  },
};
