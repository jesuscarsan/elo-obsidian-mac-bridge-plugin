import { App, PluginSettingTab, Setting } from 'obsidian';
import MacBridgePlugin from '@/main';

export class MacBridgeSettingTab extends PluginSettingTab {
    plugin: MacBridgePlugin;

    constructor(app: App, plugin: MacBridgePlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display(): void {
        const { containerEl } = this;

        containerEl.empty();

        new Setting(containerEl)
            .setName('Auto-start Bridge')
            .setDesc('Automatically start the Mac Bridge when Obsidian opens.')
            .addToggle(toggle => toggle
                .setValue(this.plugin.settings.autoStartBridge)
                .onChange(async (value) => {
                    this.plugin.settings.autoStartBridge = value;
                    await this.plugin.saveSettings();
                }));

        new Setting(containerEl)
            .setName('Photos Bridge Path')
            .setDesc('Absolute path to the elo-mac-bridge executable.')
            .addText(text => text
                .setPlaceholder('/path/to/elo-mac-bridge')
                .setValue(this.plugin.settings.photosBridgePath)
                .onChange(async (value) => {
                    this.plugin.settings.photosBridgePath = value;
                    await this.plugin.saveSettings();
                }));
    }
}
