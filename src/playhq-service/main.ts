import { JsonDataService } from '../cougarbot/utils/json-writer';
import { PlayHqService } from './playhq.service';
import { sampleFixture2 } from '../test/__stubs__/playhq';
import { createGame } from '../cougarbot/db/queries/game-repository';
import { config } from '../config/local.config';

export const retrieveTeamFixture = async (): Promise<void> => {
	let round = 0;

	try {
		const jsonWriter = new JsonDataService(__dirname, config.season);
		const playHqService = new PlayHqService();

		// Forcing method to use sampleFixture2 JSON file instead of calling API again
		// as we want to reduce the amount of times we call the API.
		// Needs to be refactored in future to remove the dependency of the API and to always utilise JSON file
		// const playHqResponse = await playHqService.getTeamFixture();
		const playHqResponse = sampleFixture2;

		await jsonWriter.writeFixture(playHqResponse);
		const basketballGamesJson = JSON.stringify(playHqResponse);
		console.log(`Basketball Games: ${basketballGamesJson}`);

		const parsedFixture = playHqService.parseGameFixture(playHqResponse);
		parsedFixture.forEach((game) => {
			console.log(`Game: ${JSON.stringify(game, null, 2)}`);

			createGame({
				round: round,
				date: new Date(game.date),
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
	}
};

void retrieveTeamFixture();
