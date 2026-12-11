jest.mock('../db/database', () => ({ db: {} }));

import {
	PAYER_TBC,
	PaymentRotationService,
	pickNextPayer,
} from './payment-rotation.service';
import { type Game, type Player } from '../db/schema';

const player = (id: number, availableToPlay = true): Player => ({
	id,
	playerName: `Player ${id}`,
	availableToPlay,
	createdAt: new Date(),
	updatedAt: new Date(),
});

const game = (id: number, date: string, whoIsPaying = PAYER_TBC): Game => ({
	id,
	round: id,
	date: new Date(date),
	homeTeam: 'Cougars',
	awayTeam: 'Opponents',
	location: 'Stadium',
	courtNumber: 1,
	whoIsPaying,
	createdAt: new Date(),
	updatedAt: new Date(),
});

describe('pickNextPayer', () => {
	it('picks the lowest id when nobody has paid yet', () => {
		expect(pickNextPayer([player(3), player(1), player(2)], [])?.id).toBe(
			1,
		);
	});

	it('rotates to the player who paid least recently', () => {
		const history = [
			game(1, '2024-01-03', 1),
			game(2, '2024-01-10', 2),
			game(3, '2024-01-17', 3),
		];
		expect(
			pickNextPayer([player(1), player(2), player(3)], history)?.id,
		).toBe(1);
	});

	it('prefers players who have never paid', () => {
		const history = [game(1, '2024-01-03', 1)];
		expect(pickNextPayer([player(1), player(2)], history)?.id).toBe(2);
	});

	it('skips unavailable players and puts them first once available again', () => {
		const players = [player(1), player(2, false), player(3)];
		const history = [game(1, '2024-01-03', 1)];
		const week2 = pickNextPayer(players, history);
		expect(week2?.id).toBe(3);

		history.push(game(2, '2024-01-10', week2!.id));
		players[1] = player(2, true);
		expect(pickNextPayer(players, history)?.id).toBe(2);
	});

	it('ignores games without an assigned payer', () => {
		const history = [
			game(1, '2024-01-03', PAYER_TBC),
			game(2, '2024-01-10', 2),
		];
		expect(pickNextPayer([player(1), player(2)], history)?.id).toBe(1);
	});

	it('returns undefined when nobody is available', () => {
		expect(pickNextPayer([player(1, false)], [])).toBeUndefined();
	});
});

describe('PaymentRotationService.assignPayer', () => {
	const setup = (players: Player[], history: Game[]) => {
		const deps = {
			findPlayers: jest.fn().mockResolvedValue(players),
			getPreviousGames: jest.fn().mockResolvedValue(history),
			updateGame: jest.fn().mockResolvedValue(undefined),
		};
		return { deps, service: new PaymentRotationService(deps) };
	};

	it('assigns and persists the next payer for an unassigned game', async () => {
		const { deps, service } = setup(
			[player(1), player(2)],
			[game(1, '2024-01-03', 1)],
		);
		const upcoming = game(2, '2024-01-10');

		const payer = await service.assignPayer(upcoming);

		expect(payer?.id).toBe(2);
		expect(upcoming.whoIsPaying).toBe(2);
		expect(deps.getPreviousGames).toHaveBeenCalledWith(upcoming.date);
		expect(deps.updateGame).toHaveBeenCalledWith(2, { whoIsPaying: 2 });
	});

	it('keeps an existing assignment so re-runs do not advance the rotation', async () => {
		const { deps, service } = setup([player(1), player(2)], []);

		const payer = await service.assignPayer(game(2, '2024-01-10', 1));

		expect(payer?.id).toBe(1);
		expect(deps.updateGame).not.toHaveBeenCalled();
	});

	it('leaves the game as TBC when nobody is available', async () => {
		const { deps, service } = setup([player(1, false)], []);
		const upcoming = game(2, '2024-01-10');

		expect(await service.assignPayer(upcoming)).toBeUndefined();
		expect(upcoming.whoIsPaying).toBe(PAYER_TBC);
		expect(deps.updateGame).not.toHaveBeenCalled();
	});
});
