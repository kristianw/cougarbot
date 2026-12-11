import { findPlayers } from '../db/queries/player-repository';
import { getPreviousGames, updateGame } from '../db/queries/game-repository';
import { type Game, type Player } from '../db/schema';

/** Sentinel stored in game.whoIsPaying when no payer has been assigned yet. */
export const PAYER_TBC = 0;

type PaymentRotationDeps = {
	findPlayers: () => Promise<Player[]>;
	getPreviousGames: (before: Date) => Promise<Game[]>;
	updateGame: (id: number, game: { whoIsPaying: number }) => Promise<void>;
};

const defaultDeps: PaymentRotationDeps = {
	findPlayers,
	getPreviousGames,
	updateGame,
};

/**
 * Picks who pays for the next game from the payment history.
 *
 * The payer is the available player who paid least recently. Players who have
 * never paid go first, and ties go to the lowest player id. Because the choice
 * comes from history rather than a stored pointer, a player skipped while
 * unavailable is first in line once they are available again.
 */
export function pickNextPayer(
	players: Player[],
	previousGames: Game[],
): Player | undefined {
	const lastPaid = new Map<number, number>();
	for (const game of previousGames) {
		if (game.whoIsPaying === PAYER_TBC) continue;
		const paidAt = new Date(game.date).getTime();
		const prev = lastPaid.get(game.whoIsPaying);
		if (prev === undefined || paidAt > prev) {
			lastPaid.set(game.whoIsPaying, paidAt);
		}
	}

	return players
		.filter((p) => p.availableToPlay)
		.sort((a, b) => {
			const aPaid = lastPaid.get(a.id) ?? -Infinity;
			const bPaid = lastPaid.get(b.id) ?? -Infinity;
			return aPaid === bPaid ? a.id - b.id : aPaid - bPaid;
		})[0];
}

export class PaymentRotationService {
	constructor(private readonly deps: PaymentRotationDeps = defaultDeps) {}

	/**
	 * Returns the player paying for `game`, assigning and saving one if the
	 * game has none yet. Safe to call repeatedly for the same game.
	 */
	public async assignPayer(game: Game): Promise<Player | undefined> {
		const players = await this.deps.findPlayers();

		if (game.whoIsPaying !== PAYER_TBC) {
			return players.find((p) => p.id === game.whoIsPaying);
		}

		const previousGames = await this.deps.getPreviousGames(
			new Date(game.date),
		);
		const payer = pickNextPayer(players, previousGames);
		if (payer === undefined) return undefined;

		await this.deps.updateGame(game.id, { whoIsPaying: payer.id });
		game.whoIsPaying = payer.id;
		return payer;
	}
}
