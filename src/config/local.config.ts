import dotenv from 'dotenv';
import path from 'path';
import { type Config } from '../types/config';

// All values come from the (gitignored) .env file at the repo root.
// See .env.example for the required keys.
dotenv.config({
	path: path.resolve(__dirname, '../../.env'),
});

export const config: Config = {
	googleCalendarId: process.env.GOOGLE_CALENDAR_ID ?? '',
	season: process.env.SEASON ?? '',
	databaseName: process.env.DATABASE_NAME ?? '',
	databaseUsername: process.env.DATABASE_USERNAME ?? '',
	databasePassword: process.env.DATABASE_PASSWORD ?? '',
	databaseHost: process.env.DATABASE_HOST ?? '',
	databasePort: parseInt(process.env.DATABASE_PORT ?? '5432'),
	apiPort: parseInt(process.env.API_PORT ?? '9000'),
	signalEndpoint: process.env.SIGNAL_ENDPOINT ?? '',
	signalSourceNumber: process.env.SIGNAL_SOURCE_NUMBER ?? '',
	signalGroupId: process.env.SIGNAL_GROUP_ID ?? '',
	playerList: process.env.PLAYER_LIST?.split(',') ?? [],
};
