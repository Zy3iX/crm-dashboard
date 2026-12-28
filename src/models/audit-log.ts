import { Model, model, models, Schema, Types } from "mongoose";

const AUDIT_ACTIONS = [
  "client:update",
  "client:takeover",
  "client:delete",
  "client:reassign",
] as const;

export type AuditLogType = {
  action: (typeof AUDIT_ACTIONS)[number];
  actorId: Types.ObjectId;
  targetId: Types.ObjectId;
  changes: Record<string, unknown>;
  createdAt: Date;
};

const auditLogSchema = new Schema<AuditLogType>(
  {
    action: {
      type: String,
      enum: AUDIT_ACTIONS,
      required: true,
    },
    actorId: { type: Schema.ObjectId, ref: "User", required: true },
    targetId: { type: Schema.ObjectId, ref: "Client", required: true },
    changes: { type: Schema.Types.Mixed, required: true, default: {} },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

auditLogSchema.index(
  { targetId: 1, createdAt: -1 },
  {
    name: "idx_target_created",
  },
);

export const AuditLog: Model<AuditLogType> =
  models.AuditLog || model("AuditLog", auditLogSchema);

