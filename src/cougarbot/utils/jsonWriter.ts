import * as fs from 'fs';
import { BasketballGame } from '../../types/basketball';
import path from 'path';
import { PlayHqResponse } from '../../types/playhq';

export class JsonDataService {
	private readonly baseDir: string;
	private readonly fixtureFile: string;
	private readonly parsedGames: string;

	constructor(baseDirectory: string, season: string) {
		if (!doesDirectoryExist(baseDirectory)) {
			throw new Error(`Base Directory ${baseDirectory} does not exist.`);
		}
		this.baseDir = baseDirectory;

		this.fixtureFile = path.join(this.baseDir, `cougars-${season}.json`);
		this.parsedGames = path.join(this.baseDir, `parsed-${season}.json`);

		this.initializeFiles();
	}

	private initializeFiles(): void {
		this.createEmptyFile(this.fixtureFile);
	}

	private createEmptyFile(filename: string): void {
		if (!fs.existsSync(`${this.baseDir}/${filename}`)) {
			fs.writeFileSync(filename, '[]');
		}
	}

	private appendDataToFile<T>(filename: string, data: T[]): void {
		const jsonData = fs.readFileSync(filename, 'utf-8');
		const dataArray: T[] = JSON.parse(jsonData);
		dataArray.push(...data);
		fs.writeFileSync(filename, JSON.stringify(dataArray, null, 2));
	}

	public async writeFixture(fixture: PlayHqResponse): Promise<void> {
		this.appendDataToFile(this.fixtureFile, [fixture]);
	}

	public writeParsedGames(game: BasketballGame[]): void {
		this.appendDataToFile(this.parsedGames, game);
	}
}

export const doesDirectoryExist = (baseDirectory: string): boolean => {
	if (!fs.existsSync(baseDirectory)) return false;
	console.log(`Base Directory ${baseDirectory} exists.`);
	return true;
};
