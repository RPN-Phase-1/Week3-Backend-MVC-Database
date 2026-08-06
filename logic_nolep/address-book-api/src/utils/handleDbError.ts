import { Response } from "express";

/**
 * Maps common Postgres error codes to sensible HTTP responses instead of
 * always falling back to a generic 500.
 *
 * - 23505 unique_violation      -> 409 Conflict
 * - 23503 foreign_key_violation -> 400 Bad Request
 * - anything else               -> 500 Internal Server Error
 */
export function handleDbError(err: any, res: Response) {
    const code = err?.code;

    if (code === "23505") {
        return res.status(409).json({ message: `Conflict: ${err.detail ?? err.message}` });
    }

    if (code === "23503") {
        return res.status(400).json({ message: `Invalid reference: ${err.detail ?? err.message}` });
    }

    // Our own validation errors (e.g. GroupContactModel.assertReferencesExist)
    // are plain Errors without a Postgres error code -- surface those as 400s.
    if (!code && err instanceof Error) {
        return res.status(400).json({ message: err.message });
    }

    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
}
