# Blank site

All website content, application code, personal messages, artwork, icons, sharing previews, fonts and frontend dependencies have been removed at the owner’s request.

`npm ci && npm run build` produces only an empty page, robots.txt, and a temporary service-worker retirement script. The retirement script clears the former app’s offline caches and unregisters itself when a returning browser reconnects. It does not inspect personal browser writing.

Pushes to main retain the existing deployment connection. The workflow verifies the blank live homepage and checks that former content URLs return 404 or 410. The domain and repository history remain available.
