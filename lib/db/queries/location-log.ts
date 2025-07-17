import { and, eq } from "drizzle-orm";

import db from "..";
import { type InsertLocationLog, locationLog } from "../schema";

export async function insertLocationLog(
  locationId: number,
  insertable: InsertLocationLog,
  userId: number,
) {
  const [inserted] = await db.insert(locationLog).values({
    ...insertable,
    locationId,
    userId,
  }).returning();

  return inserted;
}

export async function findLocationLog(
  id: number,
  userId: number,
) {
  const [foundLog] = await db
    .select()
    .from(locationLog)
    .where(and(
      eq(locationLog.id, id),
      eq(locationLog.userId, userId),
    ));

  return foundLog;
}
