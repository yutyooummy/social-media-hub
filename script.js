const siteConfig = {
  name: "Creator Name",
  description: "Come hang out, catch the latest, and find me around the web.",
  discordServerId: "",
  discordInviteUrl: "",
  socials: [
    { name: "Instagram", label: "IG", url: "" },
    { name: "TikTok", label: "TT", url: "" },
    { name: "YouTube", label: "YT", url: "" },
    { name: "Twitch", label: "TW", url: "" },
  ],
};

const brandName = document.querySelector("#brand-name");
const description = document.querySelector("#intro-description");
const socialsContainer = document.querySelector("#social-links");
const serverFrame = document.querySelector("#server-frame");
const joinButton = document.querySelector("#join-button");

document.title = `${siteConfig.name} — Community & Socials`;
document.querySelector('meta[name="description"]').content =
  `Find the community and social channels for ${siteConfig.name}.`;
brandName.textContent = siteConfig.name;
document.querySelector(".brand").setAttribute("aria-label", `${siteConfig.name} home`);
document.querySelector(".brand-mark").textContent = siteConfig.name.trim().charAt(0).toUpperCase() || "C";
description.textContent = siteConfig.description;
document.querySelector(".orbit-center").textContent =
  siteConfig.name.trim().charAt(0).toUpperCase() || "C";

for (const social of siteConfig.socials) {
  if (!social.url) continue;

  let url;
  try {
    url = new URL(social.url);
  } catch {
    console.warn(`Skipping invalid URL for ${social.name}.`);
    continue;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    console.warn(`Skipping non-web URL for ${social.name}.`);
    continue;
  }

  const link = document.createElement("a");
  link.className = "social-link";
  link.href = url.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const symbol = document.createElement("span");
  symbol.className = "social-symbol";
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = social.label;

  const name = document.createElement("span");
  name.textContent = social.name;
  link.append(symbol, name);
  socialsContainer.append(link);
}

if (siteConfig.discordServerId.trim()) {
  const iframe = document.createElement("iframe");
  iframe.title = `${siteConfig.name} Discord server`;
  iframe.src = `https://discord.com/widget?id=${encodeURIComponent(siteConfig.discordServerId.trim())}&theme=dark`;
  iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  serverFrame.replaceChildren(iframe);
}

if (siteConfig.discordInviteUrl) {
  try {
    const inviteUrl = new URL(siteConfig.discordInviteUrl);
    if (inviteUrl.protocol === "https:" && inviteUrl.hostname === "discord.gg") {
      joinButton.href = inviteUrl.href;
    } else {
      throw new Error("Discord invite links must use https://discord.gg/.");
    }
  } catch (error) {
    console.warn("Discord invite link was not added:", error.message);
    joinButton.classList.add("is-disabled");
    joinButton.removeAttribute("href");
    joinButton.setAttribute("aria-disabled", "true");
  }
} else {
  joinButton.classList.add("is-disabled");
  joinButton.removeAttribute("href");
  joinButton.setAttribute("aria-disabled", "true");
}
