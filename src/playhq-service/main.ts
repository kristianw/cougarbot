import { JsonDataService } from '../cougarbot/utils/jsonWriter';
import { PlayHqService } from './playhq';
import { sampleFixture2 } from './sample-data';
import { createGame } from '../cougarbot/db/queries/gameRepository';

export const retrieveTeamFixture = async () => {
	try {
		const jsonWriter = new JsonDataService(__dirname, '2023-summer');
		const playHqService = new PlayHqService();
		// const playHqResponse = await playHqService.getTeamFixture();
		const playHqResponse = sampleFixture2;
		await jsonWriter.writeFixture(playHqResponse);
		const basketballGamesJson = JSON.stringify(playHqResponse);
		console.log(`Basketball Games: ${basketballGamesJson}`);

		const parsedFixture = playHqService.parseGameFixture(playHqResponse);
		let round = 0;
		parsedFixture.forEach((game) => {
			console.log(`Game: ${JSON.stringify(game, null, 2)}`);
			createGame({
				round: round,
				date: new Date(game.date),
				gameTime: new Date(game.date),
				homeTeam: game.homeTeam,
				awayTeam: game.awayTeam,
				location: game.location,
				courtNumber: Number(game.courtNumber),
				whoIsPaying:
					game.whoIsPaying === 'TBC' ? 0 : Number(game.whoIsPaying),
			});
			round++;
		});
	} catch (error) {
		console.error(`Unable to retrieve team fixture - ${error}`);
		return 0;
	}
};

void retrieveTeamFixture();
