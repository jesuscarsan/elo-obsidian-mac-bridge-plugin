import { spawn, ChildProcess } from 'child_process';
import { showMessage, TranslationService } from '@elo/obsidian-plugin';
import { MacBridgePluginSettings } from '@/Infrastructure/Presentation/Obsidian/settings';
import { BridgeProvider } from '@/Domain/Ports/BridgeProvider';

export class BridgeProcessManager implements BridgeProvider {
	private photosBridgeProcess: ChildProcess | null = null;
	private settings: MacBridgePluginSettings;

	constructor(
		settings: MacBridgePluginSettings,
		private readonly translationService: TranslationService,
	) {
		this.settings = settings;
	}

	public updateSettings(settings: MacBridgePluginSettings) {
		this.settings = settings;
	}

	public async startBridge(force = false) {
		if (this.photosBridgeProcess) {
			showMessage('bridge.alreadyRunning', undefined, this.translationService);
			return;
		}

		const executable = this.settings.photosBridgePath;

		if (!executable) {
			showMessage('bridge.notConfigured', undefined, this.translationService);
			return;
		}

		console.log(`Starting PhotosBridge at ${executable}...`);

		try {
			this.photosBridgeProcess = spawn(executable, [], {
				detached: false,
				stdio: ['ignore', 'pipe', 'pipe'],
			});

			this.photosBridgeProcess.stdout?.on('data', (data) => {
				console.log(`[PhotosBridge] ${data}`);
			});

			this.photosBridgeProcess.stderr?.on('data', (data) => {
				console.error(`[PhotosBridge] ${data}`);
				if (data.toString().includes('Address already in use')) {
					console.log('[PhotosBridge] Port busy, assuming external bridge is active.');
				}
			});

			this.photosBridgeProcess.on('error', (err) => {
				console.error('PhotosBridge failed to start:', err);
				showMessage('bridge.startErrorNative', undefined, this.translationService);
				this.photosBridgeProcess = null;
			});

			this.photosBridgeProcess.on('exit', (code) => {
				console.log(`PhotosBridge exited with code ${code}`);
				this.photosBridgeProcess = null;
			});

			this.photosBridgeProcess.unref();
			console.log('PhotosBridge process spawned.');
			showMessage('bridge.started', undefined, this.translationService);
		} catch (e) {
			console.error('Exception starting PhotosBridge:', e);
			showMessage('bridge.exception', undefined, this.translationService);
		}
	}

	public stopBridge() {
		if (this.photosBridgeProcess) {
			console.log('Stopping PhotosBridge...');
			this.photosBridgeProcess.kill();
			this.photosBridgeProcess = null;
			showMessage('bridge.stopped', undefined, this.translationService);
		} else {
			showMessage('bridge.notRunning', undefined, this.translationService);
		}
	}

	public isRunning(): boolean {
		return this.photosBridgeProcess !== null;
	}
}
