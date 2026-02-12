import { Plugin } from 'obsidian';
import {
	MacBridgePluginSettings,
	DEFAULT_SETTINGS,
} from '@/Infrastructure/Presentation/Obsidian/settings';
import { BridgeProcessManager } from '@/Infrastructure/Adapters/Bridge/BridgeProcessManager';
import { BridgeService } from '@/Application/Services/BridgeService';
import { MacBridgeSettingTab } from '@/Infrastructure/Presentation/Obsidian/SettingsView';
import { ObsidianTranslationAdapter, TranslationService } from '@elo/obsidian-plugin';
import en from './I18n/locales/en';
import es from './I18n/locales/es';

export default class MacBridgePlugin extends Plugin {
	settings!: MacBridgePluginSettings;
	bridgeService!: BridgeService;
	public translationService!: TranslationService;

	async onload() {
		await this.loadSettings();

		// --- I18n ---
		this.translationService = new ObsidianTranslationAdapter({ en, es });

		const bridgeProcessManager = new BridgeProcessManager(this.settings, this.translationService);
		this.bridgeService = new BridgeService(bridgeProcessManager);

		// Add settings tab
		this.addSettingTab(new MacBridgeSettingTab(this.app, this));

		// Add command to start bridge
		this.addCommand({
			id: 'start-bridge',
			name: this.translationService.t('command.startBridge'),
			callback: () => {
				this.bridgeService.startBridge(true);
			},
		});

		// Add command to stop bridge
		this.addCommand({
			id: 'stop-bridge',
			name: this.translationService.t('command.stopBridge'),
			callback: () => {
				this.bridgeService.stopBridge();
			},
		});

		if (this.settings.autoStartBridge) {
			this.bridgeService.startBridge();
		}
	}

	async onunload() {
		this.bridgeService.stopBridge();
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
		this.bridgeService.updateSettings(this.settings);
	}
}
