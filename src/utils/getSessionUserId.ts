import { getSession } from "auth-astro/server";

/**
 * Returns the authenticated user's DB id, or null when there is no valid session.
 * This is the ONLY trusted source of the owner id for list/card operations:
 * never derive it from a client-supplied field.
 */
export async function getSessionUserId(request: Request): Promise<number | null> {
	const session = await getSession(request);
	const userId = parseInt(session?.user?.id?.toString() || "0", 10);
	return Number.isFinite(userId) && userId > 0 ? userId : null;
}
