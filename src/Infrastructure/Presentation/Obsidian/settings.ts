export interface MacBridgePluginSettings {
    autoStartBridge: boolean;
    photosBridgePath: string;
}

export const DEFAULT_SETTINGS: MacBridgePluginSettings = {
    autoStartBridge: false,
    photosBridgePath: '/Users/joshua/my-docs/code/elo-mac-bridge/EloMacBridge.app/Contents/MacOS/elo-mac-bridge',
};
