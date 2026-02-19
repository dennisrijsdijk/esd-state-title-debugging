import streamDeck from "@elgato/streamdeck";

import { ActionTitle } from "./actions/action-title";
import { NativeTitle } from "./actions/native-title";

// We can enable "trace" logging so that all messages between the Stream Deck, and the plugin are recorded. When storing sensitive information
streamDeck.logger.setLevel("trace");

// Register the action title action.
streamDeck.actions.registerAction(new ActionTitle());

// Register the native title action.
streamDeck.actions.registerAction(new NativeTitle());

// Finally, connect to the Stream Deck.
streamDeck.connect();
