export type CalendarEvent = {
	summary: string;
	location: string;
	description: string;
	startTime: string;
};

export type GameSummary = {
	gameType: string;
	homeTeam: string;
	awayTeam: string;
	location: string;
	courtNumber: string;
};

export type BasketballGame = {
	round: string;
	date: string;
	homeTeam: string;
	awayTeam: string;
	location: string;
	courtNumber: string;
	whoIsPaying: string;
};

export type Player = {
	id: number;
	playerName: string;
	availableToPlay: boolean;
};

export type PaymentIndex = {
	paymentIndex: number;
};
