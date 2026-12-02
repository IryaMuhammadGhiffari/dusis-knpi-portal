import { execute } from "./db";

export async function writeAudit(params: {
  userId: number | null;
  action: string;
  entity: string;
  entityId?: number | null;
  meta?: Record<string, unknown> | null;
}): Promise<void> {
  try {
    await execute(
      `INSERT INTO audit_logs (user_id, action, entity, entity_id, meta)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        params.userId,
        params.action,
        params.entity,
        params.entityId ?? null,
        params.meta ? JSON.stringify(params.meta) : null,
      ],
    );
  } catch {
    // Audit logging must never break the main operation.
  }
}
