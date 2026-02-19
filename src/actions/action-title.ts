import { action, DidReceiveSettingsEvent, SingletonAction, WillAppearEvent } from "@elgato/streamdeck";

@action({ UUID: "gg.dennis.state-titles.action-title" })
export class ActionTitle extends SingletonAction<Settings> {
	override onWillAppear(ev: WillAppearEvent<Settings>): void | Promise<void> {
		return ev.action.setTitle(ev.payload.settings.actionTitle ?? "Default Title");
	}

	override onDidReceiveSettings(ev: DidReceiveSettingsEvent<Settings>): void | Promise<void> {
		return ev.action.setTitle(ev.payload.settings.actionTitle ?? "Default Title");
	}
}

/**
 * Settings for {@link ActionTitle}.
 */
type Settings = {
	actionTitle?: string;
};
