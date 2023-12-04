import axios from 'axios';
import { SignalService } from './signal.service';
import { CougarBot } from '../cougarbot/service/service';
import { config } from '../config/local.config';


describe('SignalService', () => {
    let signalService: SignalService;

    beforeEach(() => {
        signalService = new SignalService('http://localhost:8080', 'group.PLACEHOLDER_GROUP_ID', 'group.PLACEHOLDER_GROUP_ID');
    });

    afterEach(() => {
        jest.resetAllMocks();
    });

    describe('sendMessageToGroup', () => {
        // it('should send a message to the group', async () => {
        //     // Arrange
        //     const message = 'Cougarbot is online!';
        //     // const expectedUrl = 'http://example.com/sendMessage';
        //     // const expectedPayload = {
        //     //     number: '1234567890',
        //     //     groupId: 'group123',
        //     //     message: 'Hello, group!',
        //     // };

        //     // Mock the axios.post method
        //     // axios.post = jest.fn().mockResolvedValueOnce({});

        //     // Act
        //     const result = await signalService.sendMessageToGroup(message);

        //     // Assert
        //     expect(result).toEqual({});
        //     // expect(axios.post).toHaveBeenCalledTimes(1);
        //     // expect(axios.post).toHaveBeenCalledWith(expectedUrl, expectedPayload);
        // });

        // it('should throw an error if sending the message fails', async () => {
        //     // Arrange
        //     const message = 'Hello, group!';
        //     const expectedError = new Error('Failed to send message');
            
        //     // Mock the axios.post method to throw an error
        //     axios.post = jest.fn().mockRejectedValueOnce(expectedError);

        //     // Act and Assert
        //     await expect(signalService.sendMessageToGroup(message)).rejects.toThrow(expectedError);
        // });

        it('should send a message', async () => {
            const cougarBot = new CougarBot();
            const signalService = new SignalService(config.signalEndpoint, config.signalSourceNumber, config.signalGroupId);
            const nextGame = await cougarBot.getNextGame();
            const gameMessage = cougarBot.createGameMessage(nextGame);
            const result = signalService.sendMessageToGroup(gameMessage);
            console.log(gameMessage);
        })
    });
});
