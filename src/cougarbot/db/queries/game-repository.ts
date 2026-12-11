import { db } from '../database';
import { type Game, type GameUpdate, type NewGame } from '../schema';
import { sql } from 'kysely';

export async function findGames(): Promise<Game[]> {
	const query = db.selectFrom('game');
	return await query.selectAll().execute();
}

export async function getNextGame(gameDate: Date): Promise<Game> {
	// const yesterday = sub(gameDate, { days: 1 });

	return await db
		.selectFrom('game')
		.selectAll()
		.where(sql`DATE(date) = ${gameDate}`)
		.executeTakeFirstOrThrow();
}

export async function getPreviousGames(
	upcomingGameDate: Date,
): Promise<Game[]> {
	return await db
		.selectFrom('game')
		.selectAll()
		.where(sql`DATE(date) < ${upcomingGameDate}`)
		.execute();
}

export async function createGame(game: NewGame): Promise<Game> {
	return await db
		.insertInto('game')
		.values({
			...game,
			createdAt: new Date(),
			updatedAt: new Date(),
		})
		.returningAll()
		.executeTakeFirstOrThrow();
}

export async function updateGame(id: number, game: GameUpdate): Promise<void> {
	await db.updateTable('game').set(game).where('id', '=', id).execute();
}
