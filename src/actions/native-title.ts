import { action, SingletonAction } from "@elgato/streamdeck";

@action({ UUID: "gg.dennis.state-titles.native-title" })
export class NativeTitle extends SingletonAction<{}> { }