import { PlayHqService } from './playhq.service';
import { sampleFixture, sampleFixture2 } from '../test/__stubs__/playhq';

describe('PlayHQ Service', () => {
	const playHqService = new PlayHqService();
	describe('getGameData', () => {
		// Tests that the function sends a POST request to the correct endpoint
	});

	describe('storeUpcomingGames', () => {
		// Tests that storeUpcomingGames function returns an array of BasketballGame objects
		it('should parse a fixture receieved from PlayHQ', () => {
			const basketballGames =
				playHqService.parseGameFixture(sampleFixture2);
			expect(basketballGames).toBeInstanceOf(Array);
			expect(basketballGames.length).toBeGreaterThan(0);
			expect(basketballGames[0]).toHaveProperty('round');
			expect(basketballGames[0]).toHaveProperty('date');
			expect(basketballGames[0]).toHaveProperty('gameTime');
			expect(basketballGames[0]).toHaveProperty('homeTeam');
			expect(basketballGames[0]).toHaveProperty('awayTeam');
			expect(basketballGames[0]).toHaveProperty('location');
			expect(basketballGames[0]).toHaveProperty('courtNumber');
		});

		// Tests that the function 'storeUpcomingGames' correctly maps the properties of the BasketballGame object from the data
		it('test_correctly_maps_basketball_game_object_properties', () => {
			const basketballGames =
				playHqService.parseGameFixture(sampleFixture);
			const basketballGame = basketballGames[0];
			expect(basketballGame).toEqual({
				awayTeam: 'Cougars (WED)',
				courtNumber: 'Court 2',
				date: '19:15:00',
				gameTime: '19:15:00',
				homeTeam: 'Blackburn YCW',
				location: 'Mullauna College',
				round: 'Round 1',
				whoIsPaying: 'TBC',
			});
		});
	});
});
