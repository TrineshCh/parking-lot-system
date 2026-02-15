// Interface for user interface operations
export interface IUserInterfaceController {
    askQuestion(question: string): Promise<string>;
    showHeader(): void;
    showMainMenu(): void;
    close(): void;
}
