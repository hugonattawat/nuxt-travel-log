import db from "..";
import { type InsertLocatiionLogImage, locationLogImage } from "../schema";

export async function insertLocationLogImage(
  locationLogId: number,
  insertable: InsertLocatiionLogImage,
  userId: number,
) {
  const [inserted] = await db.insert(locationLogImage).values({
    ...insertable,
    userId,
    locationLogId,
  }).returning();

  return inserted;
}
