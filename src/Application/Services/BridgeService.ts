import { BridgeProvider } from '@/Domain/Ports/BridgeProvider';
import { MacBridgePluginSettings } from '@/Infrastructure/Presentation/Obsidian/settings';

export class BridgeService {
    constructor(private bridgeProvider: BridgeProvider) { }

    async startBridge(force: boolean = false): Promise<void> {
        await this.bridgeProvider.startBridge(force);
    }

    stopBridge(): void {
        this.bridgeProvider.stopBridge();
    }

    isRunning(): boolean {
        return this.bridgeProvider.isRunning();
    }

    updateSettings(settings: MacBridgePluginSettings): void {
        this.bridgeProvider.updateSettings(settings);
    }
}
