import { CougarBot } from './cougarbot.service';

describe('CougarBot_class', () => {
	// Tests that the getNextGame method of the CougarBot class returns true
	it('test_getNextGameReturnsTrue', async () => {
		const cougarBot = new CougarBot();
		const result = await cougarBot.getNextGame();
		expect(result).toBe(true);
	});

	// Tests that sortArrayWithIntegerAtTop sorts players correctly
	it('test_sortArrayWithIntegerAtTop', () => {
		const cougarBot = new CougarBot();
		const players = [
			{
				playerId: '1',
				playerName: 'John',
				availableToPlay: false,
			},
			{
				playerId: '2',
				playerName: 'Jane',
				availableToPlay: true,
			},
			{
				playerId: '3',
				playerName: 'James',
				availableToPlay: true,
			},
		];
		const sortedPlayers = cougarBot['sortArrayWithIntegerAtTop'](
			players,
			1,
		);
		expect(sortedPlayers[0].playerName).toBe('Jane');
		expect(sortedPlayers[1].playerName).toBe('James');
		expect(sortedPlayers[2].playerName).toBe('John');
	});

	describe('getNextGame', () => {
		const cougarbot = new CougarBot();
		it('should return true', async () => {
			const result = await cougarbot.getNextGame();
			expect(result).toBe(true);
		});

		it('should return the next game', async () => {
			const result = await cougarbot.getNextGame();
			expect(result).toHaveProperty('round');
			expect(result).toHaveProperty('date');
			expect(result).toHaveProperty('gameTime');
			expect(result).toHaveProperty('homeTeam');
			expect(result).toHaveProperty('awayTeam');
			expect(result).toHaveProperty('location');
			expect(result).toHaveProperty('courtNumber');
		});
	});
});
