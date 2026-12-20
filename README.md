# Social Media Hub

A lightweight, responsive landing page for your Discord community and social profiles. It uses plain HTML, CSS, and JavaScript—no build step or dependencies required.

## Customize

Edit the `siteConfig` object at the top of `script.js`:

- Set `name` and `description`.
- Add your Discord server's ID to `discordServerId`. The server's Widget must be enabled in Discord under **Server Settings → Widget** for the embedded preview to load.
- Set `discordInviteUrl` to your invite link in the form `https://discord.gg/your-invite`.
- Add profile URLs to the `socials` entries. Entries with an empty URL are hidden.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
