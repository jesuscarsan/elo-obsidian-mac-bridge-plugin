import { MacBridgePluginSettings } from '@/Infrastructure/Presentation/Obsidian/settings';

export interface BridgeProvider {
    startBridge(force?: boolean): Promise<void>;
    stopBridge(): void;
    isRunning(): boolean;
    updateSettings(settings: MacBridgePluginSettings): void;
}
