jest.mock('../db/database', () => ({ db: {} }));
jest.mock('../db/queries/game-repository');

import { CougarBot } from './cougarbot.service';
import { PaymentRotationService } from './payment-rotation.service';
import { getNextGame } from '../db/queries/game-repository';
import { type Game, type Player } from '../db/schema';

const game: Game = {
	id: 7,
	round: 3,
	date: new Date('2024-01-10T19:00:00'),
	homeTeam: 'Cougars',
	awayTeam: 'Lions',
	location: 'Stadium',
	courtNumber: 2,
	whoIsPaying: 0,
	createdAt: new Date(),
	updatedAt: new Date(),
};

const payer: Player = {
	id: 4,
	playerName: 'Jane',
	availableToPlay: true,
	createdAt: new Date(),
	updatedAt: new Date(),
};

describe('CougarBot', () => {
	it('returns the next game with its assigned payer', async () => {
		jest.mocked(getNextGame).mockResolvedValue(game);
		const rotation = { assignPayer: jest.fn().mockResolvedValue(payer) };
		const bot = new CougarBot(
			rotation as unknown as PaymentRotationService,
		);

		const result = await bot.getNextGame();

		expect(rotation.assignPayer).toHaveBeenCalledWith(game);
		expect(result).toEqual({ game, payer });
	});

	it('names the payer in the game message', () => {
		const message = new CougarBot().createGameMessage({ game, payer });
		expect(message).toContain('Game: Cougars vs Lions');
		expect(message).toContain('Location: Stadium - Court 2');
		expect(message).toContain('Paying: Jane');
	});

	it('shows TBC when no payer could be assigned', () => {
		const message = new CougarBot().createGameMessage({
			game,
			payer: undefined,
		});
		expect(message).toContain('Paying: TBC');
	});
});
