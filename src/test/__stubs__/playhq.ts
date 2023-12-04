import { PlayHqResponse } from '../../types/playhq';

export const sampleFixture = {
	data: {
		discoverTeamFixture: [
			{
				id: '7c0e57a7',
				name: 'Round 1',
				provisionalDate: '2023-04-12',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: 'a402ee7f',
							alias: null,
							pool: null,
							away: {
								id: 'c857ec16',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: 'ffd608b6',
									name: 'Winter 2023',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '0b1f64c7',
								name: 'Blackburn YCW',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: 'ffd608b6',
									name: 'Winter 2023',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: {
								winner: {
									name: 'Team A',
									value: 'HOME',
									__typename: 'TenantField',
								},
								outcome: {
									name: 'Team A won by points',
									__typename: 'TenantField',
								},
								home: {
									score: 44,
									outcome: {
										name: 'Win',
										value: 'WON',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 44,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								away: {
									score: 43,
									outcome: {
										name: 'Loss',
										value: 'LOST',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 43,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								__typename: 'GameResult',
							},
							status: {
								name: 'Final',
								value: 'FINAL',
								__typename: 'GameStatus',
							},
							date: '2023-04-12',
							allocation: {
								time: '19:15:00',
								court: {
									id: '6c1c8bdf-59b8-465f-9698-1a81c410dffd',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '5df670d9-24a0-4009-b8fd-2178f9caec12',
										name: 'Mullauna College',
										abbreviatedName: 'MLAUN',
										latitude: '-37.8079',
										longitude: '145.19063',
										address:
											'Corner of Springfield Road and Mitcham Road',
										suburb: 'Mitcham',
										state: 'VIC',
										postcode: '3132',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: true,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '19901fc9',
				name: 'Round 2',
				provisionalDate: '2023-04-19',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [
						{
							id: 'c857ec16',
							name: 'Cougars (WED)',
							logo: {
								sizes: [
									{
										url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
										dimensions: {
											width: 32,
											height: 32,
											__typename: 'ImageDimension',
										},
										__typename: 'ImageSource',
									},
									{
										url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
										dimensions: {
											width: 48,
											height: 48,
											__typename: 'ImageDimension',
										},
										__typename: 'ImageSource',
									},
									{
										url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
										dimensions: {
											width: 128,
											height: 128,
											__typename: 'ImageDimension',
										},
										__typename: 'ImageSource',
									},
									{
										url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
										dimensions: {
											width: 64,
											height: 64,
											__typename: 'ImageDimension',
										},
										__typename: 'ImageSource',
									},
									{
										url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
										dimensions: {
											width: 96,
											height: 96,
											__typename: 'ImageDimension',
										},
										__typename: 'ImageSource',
									},
									{
										url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
										dimensions: {
											width: 256,
											height: 256,
											__typename: 'ImageDimension',
										},
										__typename: 'ImageSource',
									},
								],
								__typename: 'Image',
							},
							season: {
								id: 'ffd608b6',
								name: 'Winter 2023',
								competition: {
									id: 'ae0c2607',
									name: 'Senior Domestic Competition (SDC)',
									__typename: 'DiscoverCompetition',
								},
								__typename: 'DiscoverSeason',
							},
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								type: 'ASSOCIATION',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverTeam',
						},
					],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '95916cb2',
				name: 'Round 3',
				provisionalDate: '2023-04-26',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '64ec1904',
							alias: null,
							pool: null,
							away: {
								id: 'ff4b091b',
								name: 'Pindari Pistons',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: 'ffd608b6',
									name: 'Winter 2023',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: 'c857ec16',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: 'ffd608b6',
									name: 'Winter 2023',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: {
								winner: {
									name: 'Team B',
									value: 'AWAY',
									__typename: 'TenantField',
								},
								outcome: {
									name: 'Team A won by points',
									__typename: 'TenantField',
								},
								home: {
									score: 30,
									outcome: {
										name: 'Loss',
										value: 'LOST',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 30,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								away: {
									score: 38,
									outcome: {
										name: 'Win',
										value: 'WON',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 38,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								__typename: 'GameResult',
							},
							status: {
								name: 'Final',
								value: 'FINAL',
								__typename: 'GameStatus',
							},
							date: '2023-04-26',
							allocation: {
								time: '19:15:00',
								court: {
									id: '6c1c8bdf-59b8-465f-9698-1a81c410dffd',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '5df670d9-24a0-4009-b8fd-2178f9caec12',
										name: 'Mullauna College',
										abbreviatedName: 'MLAUN',
										latitude: '-37.8079',
										longitude: '145.19063',
										address:
											'Corner of Springfield Road and Mitcham Road',
										suburb: 'Mitcham',
										state: 'VIC',
										postcode: '3132',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: true,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '4ff1a82a',
				name: 'Round 4',
				provisionalDate: '2023-05-03',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '2c6baec9',
							alias: null,
							pool: null,
							away: {
								id: '2f1a4595',
								name: 'Bobby',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: 'ffd608b6',
									name: 'Winter 2023',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: 'c857ec16',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: 'ffd608b6',
									name: 'Winter 2023',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2023-05-03',
							allocation: {
								time: '21:30:00',
								court: {
									id: '2cfbc8f7-4914-4313-b604-0ab2b6371952',
									name: 'Court 5',
									abbreviatedName: 'Crt5',
									latitude: null,
									longitude: null,
									venue: {
										id: '1f087834-da0a-4303-a270-ed5707b0411a',
										name: 'Nunawading Basketball Centre',
										abbreviatedName: 'NBC',
										latitude: '-37.8551',
										longitude: '145.16312',
										address:
											'East Burwood Reserve, Burwood Highway',
										suburb: 'East Burwood',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'c860652b',
				name: 'Round 5',
				provisionalDate: '2023-05-10',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '6c61973f',
							alias: null,
							pool: null,
							away: {
								id: 'c857ec16',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: 'ffd608b6',
									name: 'Winter 2023',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: 'f5420112',
								name: 'Nuffies United',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: 'ffd608b6',
									name: 'Winter 2023',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2023-05-10',
							allocation: {
								time: '21:30:00',
								court: {
									id: '2cfbc8f7-4914-4313-b604-0ab2b6371952',
									name: 'Court 5',
									abbreviatedName: 'Crt5',
									latitude: null,
									longitude: null,
									venue: {
										id: '1f087834-da0a-4303-a270-ed5707b0411a',
										name: 'Nunawading Basketball Centre',
										abbreviatedName: 'NBC',
										latitude: '-37.8551',
										longitude: '145.16312',
										address:
											'East Burwood Reserve, Burwood Highway',
										suburb: 'East Burwood',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '4cefd493',
				name: 'Round 6',
				provisionalDate: '2023-05-17',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '26bb0348',
				name: 'Round 7',
				provisionalDate: '2023-05-24',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'b8a87bd6',
				name: 'Round 8',
				provisionalDate: '2023-05-31',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '6e83d60a',
				name: 'Round 9',
				provisionalDate: '2023-06-07',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'f6109a35',
				name: 'Round 10',
				provisionalDate: '2023-06-14',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'ff677537',
				name: 'Round 11',
				provisionalDate: '2023-06-21',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '94962f77',
				name: 'Round 12',
				provisionalDate: '2023-06-28',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'a5fbbf0e',
				name: 'Round 13',
				provisionalDate: '2023-07-05',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '30a299f2',
				name: 'Round 14',
				provisionalDate: '2023-07-12',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '3e0c8594',
				name: 'Round 15',
				provisionalDate: '2023-07-19',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'e2873a07',
				name: 'Round 16',
				provisionalDate: '2023-07-26',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '89d07d83',
				name: 'Round 17',
				provisionalDate: '2023-08-02',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'd15aaec2',
				name: 'Round 18',
				provisionalDate: '2023-08-09',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'ff35219b',
				name: 'Round 19',
				provisionalDate: '2023-08-16',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'ee67aa97',
				name: 'Round 20',
				provisionalDate: '2023-08-23',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'e5b231ee',
				name: 'Round 21',
				provisionalDate: '2023-08-30',
				grade: {
					id: '1512b2d5',
					name: 'Wednesday Men Grading Pool R',
					season: {
						id: 'ffd608b6',
						name: 'Winter 2023',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
		],
	},
};

export const sampleFixture2: PlayHqResponse = {
	data: {
		discoverTeamFixture: [
			{
				id: '7ba0d9d9',
				name: 'Round 6',
				provisionalDate: '2023-10-25',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '9da2007a',
							alias: null,
							pool: null,
							away: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: 'efe475d2',
								name: 'No Pass Look [N]',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: {
								winner: {
									name: 'Team A',
									value: 'HOME',
									__typename: 'TenantField',
								},
								outcome: {
									name: 'Team A won by points',
									__typename: 'TenantField',
								},
								home: {
									score: 18,
									outcome: {
										name: 'Win',
										value: 'WON',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 18,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								away: {
									score: 14,
									outcome: {
										name: 'Loss',
										value: 'LOST',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 14,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								__typename: 'GameResult',
							},
							status: {
								name: 'Final',
								value: 'FINAL',
								__typename: 'GameStatus',
							},
							date: '2023-10-25',
							allocation: {
								time: '22:15:00',
								court: {
									id: '4902a6da-efd1-4652-9427-8725f9e4d2c6',
									name: 'Court 1',
									abbreviatedName: 'Crt1',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: true,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '84ef56ed',
				name: 'Round 7',
				provisionalDate: '2023-11-01',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '3bdfab7c',
							alias: null,
							pool: null,
							away: {
								id: '4d86f5e4',
								name: 'Clutch',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: {
								winner: {
									name: 'Team B',
									value: 'AWAY',
									__typename: 'TenantField',
								},
								outcome: {
									name: 'Team A won by points',
									__typename: 'TenantField',
								},
								home: {
									score: 21,
									outcome: {
										name: 'Loss',
										value: 'LOST',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 21,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								away: {
									score: 29,
									outcome: {
										name: 'Win',
										value: 'WON',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 29,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								__typename: 'GameResult',
							},
							status: {
								name: 'Final',
								value: 'FINAL',
								__typename: 'GameStatus',
							},
							date: '2023-11-01',
							allocation: {
								time: '19:15:00',
								court: {
									id: '49cc5498-e5c2-40ca-b826-d30a1bb1b31b',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: true,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'ecddc9aa',
				name: 'Round 8',
				provisionalDate: '2023-11-08',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '6b96f8a5',
							alias: null,
							pool: null,
							away: {
								id: 'b98186bf',
								name: 'And What',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: {
								winner: {
									name: 'Team B',
									value: 'AWAY',
									__typename: 'TenantField',
								},
								outcome: {
									name: 'Team A won by points',
									__typename: 'TenantField',
								},
								home: {
									score: 25,
									outcome: {
										name: 'Loss',
										value: 'LOST',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 25,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								away: {
									score: 29,
									outcome: {
										name: 'Win',
										value: 'WON',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 29,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								__typename: 'GameResult',
							},
							status: {
								name: 'Final',
								value: 'FINAL',
								__typename: 'GameStatus',
							},
							date: '2023-11-08',
							allocation: {
								time: '22:15:00',
								court: {
									id: '4902a6da-efd1-4652-9427-8725f9e4d2c6',
									name: 'Court 1',
									abbreviatedName: 'Crt1',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: true,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'b87da80d',
				name: 'Round 9',
				provisionalDate: '2023-11-15',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '1329d256',
							alias: null,
							pool: null,
							away: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '4eff2a98',
								name: 'Bricklayers (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: {
								winner: {
									name: 'Team A',
									value: 'HOME',
									__typename: 'TenantField',
								},
								outcome: {
									name: 'Team A won by points',
									__typename: 'TenantField',
								},
								home: {
									score: 38,
									outcome: {
										name: 'Win',
										value: 'WON',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 38,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								away: {
									score: 31,
									outcome: {
										name: 'Loss',
										value: 'LOST',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 31,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								__typename: 'GameResult',
							},
							status: {
								name: 'Final',
								value: 'FINAL',
								__typename: 'GameStatus',
							},
							date: '2023-11-15',
							allocation: {
								time: '20:45:00',
								court: {
									id: '9f6ea26b-8e2c-444a-b6c3-ded336ea0a3f',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '1f087834-da0a-4303-a270-ed5707b0411a',
										name: 'Nunawading Basketball Centre',
										abbreviatedName: 'NBC',
										latitude: '-37.8551',
										longitude: '145.16312',
										address:
											'East Burwood Reserve, Burwood Highway',
										suburb: 'East Burwood',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: true,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '0ebde3db',
				name: 'Round 10',
				provisionalDate: '2023-11-22',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '132abe4c',
							alias: null,
							pool: null,
							away: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '63beab82',
								name: 'The Vertically Challenged',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: {
								winner: {
									name: 'Team B',
									value: 'AWAY',
									__typename: 'TenantField',
								},
								outcome: {
									name: 'Team A won by points',
									__typename: 'TenantField',
								},
								home: {
									score: 30,
									outcome: {
										name: 'Loss',
										value: 'LOST',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 30,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								away: {
									score: 39,
									outcome: {
										name: 'Win',
										value: 'WON',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 39,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								__typename: 'GameResult',
							},
							status: {
								name: 'Final',
								value: 'FINAL',
								__typename: 'GameStatus',
							},
							date: '2023-11-22',
							allocation: {
								time: '18:30:00',
								court: {
									id: '9f6ea26b-8e2c-444a-b6c3-ded336ea0a3f',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '1f087834-da0a-4303-a270-ed5707b0411a',
										name: 'Nunawading Basketball Centre',
										abbreviatedName: 'NBC',
										latitude: '-37.8551',
										longitude: '145.16312',
										address:
											'East Burwood Reserve, Burwood Highway',
										suburb: 'East Burwood',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: true,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '32fd42f9',
				name: 'Round 11',
				provisionalDate: '2023-11-29',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '994148d3',
							alias: null,
							pool: null,
							away: {
								id: '8ee949f1',
								name: 'HRNI Bushrangers',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: {
								winner: {
									name: 'Team B',
									value: 'AWAY',
									__typename: 'TenantField',
								},
								outcome: {
									name: 'Team A won by points',
									__typename: 'TenantField',
								},
								home: {
									score: 30,
									outcome: {
										name: 'Loss',
										value: 'LOST',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 30,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								away: {
									score: 37,
									outcome: {
										name: 'Win',
										value: 'WON',
										__typename: 'TenantField',
									},
									statistics: [
										{
											count: 37,
											type: {
												value: 'TOTAL_SCORE',
												__typename:
													'GameEventConfiguration',
											},
											__typename: 'Statistic',
										},
									],
									__typename: 'GameTeamResult',
								},
								__typename: 'GameResult',
							},
							status: {
								name: 'Final',
								value: 'FINAL',
								__typename: 'GameStatus',
							},
							date: '2023-11-29',
							allocation: {
								time: '19:15:00',
								court: {
									id: '49cc5498-e5c2-40ca-b826-d30a1bb1b31b',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: true,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'deea2991',
				name: 'Round 12',
				provisionalDate: '2023-12-06',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '1a763525',
							alias: null,
							pool: null,
							away: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: 'a9fb684e',
								name: 'Jimmy’s Diamond Ducks',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2023-12-06',
							allocation: {
								time: '19:15:00',
								court: {
									id: '49cc5498-e5c2-40ca-b826-d30a1bb1b31b',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '0825bd22',
				name: 'Round 13',
				provisionalDate: '2023-12-13',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: 'b0efaad8',
							alias: null,
							pool: null,
							away: {
								id: 'efe475d2',
								name: 'No Pass Look [N]',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2023-12-13',
							allocation: {
								time: '20:45:00',
								court: {
									id: '9f6ea26b-8e2c-444a-b6c3-ded336ea0a3f',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '1f087834-da0a-4303-a270-ed5707b0411a',
										name: 'Nunawading Basketball Centre',
										abbreviatedName: 'NBC',
										latitude: '-37.8551',
										longitude: '145.16312',
										address:
											'East Burwood Reserve, Burwood Highway',
										suburb: 'East Burwood',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'feb681c2',
				name: 'Round 14',
				provisionalDate: '2024-01-17',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '40a58d01',
							alias: null,
							pool: null,
							away: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '4d86f5e4',
								name: 'Clutch',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2024-01-17',
							allocation: {
								time: '22:15:00',
								court: {
									id: '4902a6da-efd1-4652-9427-8725f9e4d2c6',
									name: 'Court 1',
									abbreviatedName: 'Crt1',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '59c9625e',
				name: 'Round 15',
				provisionalDate: '2024-01-24',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: 'b9a3fc4d',
							alias: null,
							pool: null,
							away: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: 'b98186bf',
								name: 'And What',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2024-01-24',
							allocation: {
								time: '22:15:00',
								court: {
									id: '4902a6da-efd1-4652-9427-8725f9e4d2c6',
									name: 'Court 1',
									abbreviatedName: 'Crt1',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'dd3bdbdc',
				name: 'Round 16',
				provisionalDate: '2024-01-31',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: 'c93f0713',
							alias: null,
							pool: null,
							away: {
								id: '4eff2a98',
								name: 'Bricklayers (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2024-01-31',
							allocation: {
								time: '20:45:00',
								court: {
									id: '9f6ea26b-8e2c-444a-b6c3-ded336ea0a3f',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '1f087834-da0a-4303-a270-ed5707b0411a',
										name: 'Nunawading Basketball Centre',
										abbreviatedName: 'NBC',
										latitude: '-37.8551',
										longitude: '145.16312',
										address:
											'East Burwood Reserve, Burwood Highway',
										suburb: 'East Burwood',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '3c36de9a',
				name: 'Round 17',
				provisionalDate: '2024-02-07',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '6b9bfd05',
							alias: null,
							pool: null,
							away: {
								id: '63beab82',
								name: 'The Vertically Challenged',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2024-02-07',
							allocation: {
								time: '18:30:00',
								court: {
									id: '9f6ea26b-8e2c-444a-b6c3-ded336ea0a3f',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '1f087834-da0a-4303-a270-ed5707b0411a',
										name: 'Nunawading Basketball Centre',
										abbreviatedName: 'NBC',
										latitude: '-37.8551',
										longitude: '145.16312',
										address:
											'East Burwood Reserve, Burwood Highway',
										suburb: 'East Burwood',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '6b5e5dcf',
				name: 'Round 18',
				provisionalDate: '2024-02-14',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: 'bb0db667',
							alias: null,
							pool: null,
							away: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '8ee949f1',
								name: 'HRNI Bushrangers',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2024-02-14',
							allocation: {
								time: '19:15:00',
								court: {
									id: '49cc5498-e5c2-40ca-b826-d30a1bb1b31b',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'f2e34f38',
				name: 'Round 19',
				provisionalDate: '2024-02-21',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '1454a824',
							alias: null,
							pool: null,
							away: {
								id: 'a9fb684e',
								name: 'Jimmy’s Diamond Ducks',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2024-02-21',
							allocation: {
								time: '18:30:00',
								court: {
									id: '9f6ea26b-8e2c-444a-b6c3-ded336ea0a3f',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '1f087834-da0a-4303-a270-ed5707b0411a',
										name: 'Nunawading Basketball Centre',
										abbreviatedName: 'NBC',
										latitude: '-37.8551',
										longitude: '145.16312',
										address:
											'East Burwood Reserve, Burwood Highway',
										suburb: 'East Burwood',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: 'a1369c8b',
				name: 'Round 20',
				provisionalDate: '2024-02-28',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: '13a8c791',
							alias: null,
							pool: null,
							away: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: 'efe475d2',
								name: 'No Pass Look [N]',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2024-02-28',
							allocation: {
								time: '20:45:00',
								court: {
									id: '9f6ea26b-8e2c-444a-b6c3-ded336ea0a3f',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '1f087834-da0a-4303-a270-ed5707b0411a',
										name: 'Nunawading Basketball Centre',
										abbreviatedName: 'NBC',
										latitude: '-37.8551',
										longitude: '145.16312',
										address:
											'East Burwood Reserve, Burwood Highway',
										suburb: 'East Burwood',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '81514dce',
				name: 'Round 21',
				provisionalDate: '2024-03-06',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: 'd4d1191f',
							alias: null,
							pool: null,
							away: {
								id: '4d86f5e4',
								name: 'Clutch',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2024-03-06',
							allocation: {
								time: '19:15:00',
								court: {
									id: '49cc5498-e5c2-40ca-b826-d30a1bb1b31b',
									name: 'Court 2',
									abbreviatedName: 'Crt2',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
			{
				id: '1086400f',
				name: 'Round 22',
				provisionalDate: '2024-03-13',
				grade: {
					id: '04fcf7ea',
					name: 'Wednesday Men Section 9',
					season: {
						id: '0a007eba',
						name: 'Summer 2023/24',
						competition: {
							id: 'ae0c2607',
							name: 'Senior Domestic Competition (SDC)',
							organisation: {
								id: '87b2f13c',
								name: 'Melbourne East Basketball Association (MEBA)',
								__typename: 'DiscoverOrganisation',
							},
							__typename: 'DiscoverCompetition',
						},
						__typename: 'DiscoverSeason',
					},
					__typename: 'DiscoverGrade',
				},
				fixture: {
					byes: [],
					games: [
						{
							id: 'f20d1674',
							alias: null,
							pool: null,
							away: {
								id: 'b98186bf',
								name: 'And What',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							home: {
								id: '68ca9d6c',
								name: 'Cougars (WED)',
								logo: {
									sizes: [
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_32,w_32/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 32,
												height: 32,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_48,w_48/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 48,
												height: 48,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_128,w_128/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 128,
												height: 128,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_64,w_64/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 64,
												height: 64,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_96,w_96/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 96,
												height: 96,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
										{
											url: 'https://res.cloudinary.com/playhq/image/upload/h_256,w_256/v1/production/bv/87b2f13c-570c-55e5-bd03-05e6e7db7631/1657924640734/logo.jpg',
											dimensions: {
												width: 256,
												height: 256,
												__typename: 'ImageDimension',
											},
											__typename: 'ImageSource',
										},
									],
									__typename: 'Image',
								},
								season: {
									id: '0a007eba',
									name: 'Summer 2023/24',
									competition: {
										id: 'ae0c2607',
										name: 'Senior Domestic Competition (SDC)',
										__typename: 'DiscoverCompetition',
									},
									__typename: 'DiscoverSeason',
								},
								organisation: {
									id: '87b2f13c',
									name: 'Melbourne East Basketball Association (MEBA)',
									type: 'ASSOCIATION',
									__typename: 'DiscoverOrganisation',
								},
								__typename: 'DiscoverTeam',
							},
							result: null,
							status: {
								name: 'Upcoming',
								value: 'UPCOMING',
								__typename: 'GameStatus',
							},
							date: '2024-03-13',
							allocation: {
								time: '22:15:00',
								court: {
									id: '4902a6da-efd1-4652-9427-8725f9e4d2c6',
									name: 'Court 1',
									abbreviatedName: 'Crt1',
									latitude: null,
									longitude: null,
									venue: {
										id: '47cf00fd-8305-4547-bd2c-63b23d2a167b',
										name: 'Forest Hill Secondary College',
										abbreviatedName: 'FHSC',
										latitude: '-37.84829',
										longitude: '145.16259',
										address: '178/180 Mahoneys Road',
										suburb: 'Burwood East',
										state: 'VIC',
										postcode: '3151',
										country: 'Australia',
										__typename: 'DiscoverVenue',
									},
									__typename: 'DiscoverCourt',
								},
								__typename: 'DiscoverAllocation',
							},
							isStale: false,
							__typename: 'DiscoverGame',
						},
					],
					__typename: 'DiscoverRoundFixture',
				},
				__typename: 'DiscoverRound',
			},
		],
	},
};
