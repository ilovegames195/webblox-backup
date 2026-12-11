# Security review branch

This is a non-playable, fail-closed review build. Do not merge or deploy over the working main branch.

- Removes the raw Roblox session-cookie entry and proxy-session import from the active browser script.
- Clears the three Webblox storage keys on the current origin; does not revoke a Roblox session or clear other origins.
- Unregisters the old worker for this application's exact scope where possible.
- Disables WebSocket upgrades and exposes only the launcher document, script and CSS. No engine or relay requests are served by this server.
- Does not add OAuth or another login mechanism. Official gameplay authorization and engine hosting permissions remain unresolved.
- Existing tests do not establish runtime security, third-party dependency integrity or authorization. Review changes and test in a separate environment before deployment.
- The main branch and its existing deployment are unchanged. They retain the risks identified in the earlier review.

If a session cookie was previously entered, revoke that session via Roblox's official security settings. Do not share account secrets.
