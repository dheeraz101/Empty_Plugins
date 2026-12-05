# Plugin Release Artifacts

Files below `releases/<plugin-id>/<release-id>/` are published snapshots. Do not overwrite or edit an existing release artifact. Publish a new directory and release ID for every code or metadata change, update `plugins.json`, compute the artifact SHA-256 SRI value from the final bytes, then sign the exact catalog bytes with the protected maintainer key. Runtime integrity verification prevents a changed artifact from executing under an old digest; release-history validation also rejects a reused release ID with different URL, version, or digest.

The signature authenticates the catalog against a public key pinned in `Another/core/core.js`. SHA-256 alone does not authenticate a publisher. Keep private keys outside this project and rotate only through a reviewed source change.
