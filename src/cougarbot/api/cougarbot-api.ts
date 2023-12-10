import express, { Express, Request, Response } from 'express';
import { CougarBot } from '../service/cougarbot.service';
import { config } from '../../config/local.config';
import { SignalService } from '../../signal/signal.service';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
	res.send('Hello World!');
});

app.get('/game/next', async (req: Request, res: Response) => {
	const cougarBot = new CougarBot();
	const signalService = new SignalService(
		config.signalEndpoint,
		config.signalSourceNumber,
		config.signalGroupId,
	);

	const nextGame = await cougarBot.getNextGame();
	const gameMessage = cougarBot.createGameMessage(nextGame);
	await signalService.sendMessageToGroup(gameMessage);

	res.send(gameMessage);
});

app.listen(config.apiPort, () => {
	console.log(`Server is listening on port ${config.apiPort}`);
});
