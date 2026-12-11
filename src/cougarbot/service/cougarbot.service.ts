import { type CalendarEvent, type GameSummary } from '../../types/basketball';
import { getNextDayOfWeek } from '../utils/utils';
import { getNextGame } from '../db/queries/game-repository';
import { type Game, type Player } from '../db/schema';
import { PaymentRotationService } from './payment-rotation.service';

export type UpcomingGame = {
	game: Game;
	payer: Player | undefined;
};

export class CougarBot {
	constructor(
		private readonly paymentRotation: PaymentRotationService = new PaymentRotationService(),
	) {}

	public async getNextGame(): Promise<UpcomingGame> {
		try {
			// Determine when the next wednesday is
			const nextWednesday = getNextDayOfWeek(new Date(), 3);

			// Get the next game from Postgres
			const game = await getNextGame(nextWednesday);

			// Determine (and persist) who is paying for the game
			const payer = await this.paymentRotation.assignPayer(game);

			return { game, payer };
		} catch (error) {
			console.error(error);
			throw new Error('Unable to get next game');
		}
	}

	private static extractGameSummary(
		upcomingEvent: CalendarEvent,
	): GameSummary {
		const gameSummaryArray = upcomingEvent.summary.split(',');
		return {
			gameType: gameSummaryArray[0],
			homeTeam: gameSummaryArray[1],
			awayTeam: gameSummaryArray[2],
			location: gameSummaryArray[3],
			courtNumber: gameSummaryArray[4],
		};
	}

	createGameMessage({ game, payer }: UpcomingGame): string {
		return (
			`Upcoming game:\n` +
			`\n` +
			`Date: ${game.date.toDateString()}\n` +
			`Game: ${game.homeTeam} vs ${game.awayTeam}\n` +
			`Location: ${game.location} - Court ${game.courtNumber}\n` +
			`Paying: ${payer?.playerName ?? 'TBC'}\n` +
			`\n` +
			`Sent via CougarBot v2.1`
		);
	}
}
