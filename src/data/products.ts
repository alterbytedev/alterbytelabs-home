export type Shot = { file: string; title: string; group: string };
export type Feature = { title: string; text: string; shot: string };

export type Product = {
  slug: string;
  name: string;
  kind: string;
  /** Short line on the card and under the name. */
  tagline: string;
  overview: string[];
  /** Cover: dot letters (12 at most) and which drawing of topics.ts. */
  cover: { text: string; topic: string };
  facts: [string, string][];
  links: { label: string; href: string }[];
  hero: string;
  /** Picked for the top of the page, under the hero. */
  picks: string[];
  features: Feature[];
  /** How it works: each flow is a short row of steps, drawn with arrows between them. */
  how?: { title: string; steps: string[] }[];
  install?: { note: string; code: string };
  shots: Shot[];
};

const shots = (group: string, list: [string, string][]): Shot[] =>
  list.map(([file, title]) => ({ file, title, group }));

export const products: Product[] = [
  {
    slug: "omni-jumphost",
    name: "Omni Jumphost",
    kind: "Remote access",
    tagline:
      "A jump host in the browser: SSH, Telnet, RDP, file transfer and browsers on the jump host, without a client on your computer.",
    overview: [
      "People open servers, switches, desktops and websites from one place, and never see the passwords. They sign in and see only the hosts that were granted to them.",
      "Every connection leaves a trace: who connected where, when, why and for how long. Terminal sessions are recorded, and screens of RDP and browser sessions can be too.",
    ],
    cover: { text: "JUMPHOST", topic: "security" },
    facts: [
      ["Protocols", "SSH, Telnet, RDP, web"],
      ["Runs on", "Debian 13, Docker"],
      ["License", "MIT"],
    ],
    links: [{ label: "GitHub", href: "https://github.com/alterbytedev/prisma-jumphost" }],
    hero: "activity",
    picks: ["ssh", "rdp", "hosts"],
    features: [
      { title: "Hosts in folders", text: "Hosts show like files in folders, and also in the menu at the left. Several sessions stay open beside each other.", shot: "hosts-folder" },
      { title: "SSH, Telnet and RDP", text: "Terminals and remote desktops in the browser. Always-on keeps a terminal running when the browser closes.", shot: "rdp" },
      { title: "Browsers on the jump host", text: "For web pages that only the jump host can reach: a private browser per session, or a shared one for the team.", shot: "browser-private" },
      { title: "Access per host, with an end date", text: "Grant a host or a folder to a person or a group, with an optional last day.", shot: "access" },
      { title: "SSH keys without copying secrets", text: "Generate or bring a key. The private key is saved encrypted and never shown; a script puts the public key on the server.", shot: "ssh-key-script" },
      { title: "Audit log and recordings", text: "Notes before each connection, a log that exports to CSV, and a replay of what was on screen.", shot: "recording" },
      { title: "Recordings on your own storage", text: "Each finished recording is copied to S3, SFTP, SMB or WebDAV. A test checks it before it is saved, and a short how-to is behind “?”.", shot: "recording-settings" },
    ],
    how: [
      { title: "A connection", steps: ["You sign in, in the browser", "The app checks what you may open", "The gateway signs in to the host, so you never see the password", "SSH, Telnet, RDP or a browser"] },
      { title: "A recording", steps: ["The session is recorded", "The session ends", "If you set a storage, a copy goes there, and is tried again while it is off", "The audit log plays it"] },
    ],
    install: {
      note: "On a new Debian 13 server with sudo. The script asks how people reach the jump host and starts everything.",
      code: "sudo apt-get update && sudo apt-get install -y git openssl\ngit clone -b m0 https://github.com/alterbytedev/prisma-jumphost.git\ncd prisma-jumphost\nsudo ./scripts/install-jumphost.sh",
    },
    shots: [
      ...shots("Hosts", [["hosts", "All hosts"], ["hosts-folder", "Hosts of a folder"], ["host-add", "Add a host"]]),
      ...shots("Sessions", [["ssh", "SSH terminal"], ["telnet", "Telnet terminal"], ["rdp", "Remote desktop over RDP"], ["browser-private", "Private browser"], ["browser-shared", "Public browser"], ["browser-shared-second-user", "Public browser, a second user"]]),
      ...shots("SSH keys", [["ssh-key-own", "Bring your own key"], ["ssh-key-made", "Public key of a new key"], ["ssh-key-list", "All keys"], ["ssh-key-script", "Put the key on a server"]]),
      ...shots("Users and access", [["user-add", "Add a user"], ["user-link", "One-time password link"], ["access", "Access to a host"]]),
      ...shots("Audit", [["notes-before-connect", "Notes before connecting"], ["activity", "Audit log"], ["recording", "Recording of an SSH session"], ["recording-browser", "Recording of a browser"], ["recording-settings", "What is recorded"], ["recording-storage", "Remote storage of recordings"], ["recording-storage-help", "How to set up the storage"]]),
      ...shots("Install", [["install-ip", "Install script, by IP address"], ["install-load-balancer", "Install script, behind a load balancer"], ["install-first-account", "The first account"]]),
    ],
  },
  {
    slug: "portslash",
    name: "portslash",
    kind: "Reverse proxy",
    tagline:
      "A self-hosted Nginx web GUI: a reverse proxy manager that gives every app on your server its own web address.",
    overview: [
      "You have apps running on ports. portslash gives each one a web address, decides who may open it, and tells you when one stops. No Nginx files to edit, no Docker.",
      "Use a path or a subdomain, protect apps with a sign-in, and reach them through Cloudflare Tunnel, Tailscale Funnel, a domain with Let's Encrypt, or an IP address.",
    ],
    cover: { text: "PORTSLASH", topic: "networking" },
    facts: [
      ["Proxy", "Nginx"],
      ["Runs on", "Debian 12+, Ubuntu 22.04+"],
      ["License", "MIT"],
    ],
    links: [{ label: "GitHub", href: "https://github.com/alterbytedev/portslash-nginx-proxy" }],
    hero: "routes",
    picks: ["add-route", "not-responding", "setup-address"],
    features: [
      { title: "A web address in seconds", text: "Type a name, pick the app, save. It lists the ports on your server where a web app answers.", shot: "add-route" },
      { title: "See where it breaks", text: "It draws the way from visitor to app, marks the step that fails and gives the commands to check it.", shot: "not-responding" },
      { title: "A sign-in in front of any app", text: "Require login, one password for one app, or public. New apps require a login unless you choose otherwise.", shot: "sign-in" },
      { title: "Path or subdomain", text: "example.com/shop/ or shop.example.com, chosen per app, with the difference explained inside the dashboard.", shot: "how-it-works" },
      { title: "Works without a public IP", text: "A three-step wizard sets it up with your domain, the server's IP address or a tunnel.", shot: "setup-address" },
      { title: "Know who changed what", text: "Every change to a route, a setting or an account is written down, with sign-ins.", shot: "activity" },
    ],
    install: {
      note: "It asks nothing, installs what is missing and prints a link to the setup wizard.",
      code: "git clone https://github.com/alterbytedev/portslash-nginx-proxy.git\ncd portslash-nginx-proxy\nsudo ./setup.sh",
    },
    shots: [
      ...shots("Routes", [["routes", "Dashboard with all routes"], ["add-route", "Add a route"], ["rename", "Rename, with a redirect"], ["how-it-works", "How routes work"], ["not-responding", "Where an app breaks"], ["notification", "An app is not responding"]]),
      ...shots("Setup", [["setup-account", "1. Your account"], ["setup-address", "2. The address"], ["setup-security", "3. Who gets in"]]),
      ...shots("Security and admin", [["sign-in", "Sign in before a protected app"], ["password-check", "Password before a change"], ["accounts", "Accounts"], ["activity", "Activity log"], ["settings", "Server settings"]]),
      ...shots("Phone", [["phone-routes", "Routes on a phone"], ["phone-add-route", "Add a route on a phone"]]),
    ],
  },
  {
    slug: "saas-kit",
    name: "Alterbyte SaaS Kit",
    kind: "App starter",
    tagline: "A starting point for business web apps, ready to build on.",
    overview: [
      "You get sign-in, roles and permissions, tenants with an activity log, work in the background, a safe way to talk to other systems, and a dashboard with ready-made tables, charts and forms.",
      "It is made to be built on with AI agents: write a spec, build task by task, review. What you do not need goes with one command.",
    ],
    cover: { text: "SAAS KIT", topic: "virtualization" },
    facts: [
      ["Stack", "Next.js, TypeScript, PostgreSQL"],
      ["Runs on", "Your server or Vercel"],
      ["License", "MIT"],
    ],
    links: [
      { label: "GitHub", href: "https://github.com/alterbytedev/alterbyte-saas-kit" },
      { label: "Documentation", href: "https://deepwiki.com/alterbytedev/alterbyte-saas-kit" },
    ],
    hero: "dashboard",
    picks: ["roles", "site", "tenant"],
    features: [
      { title: "Sign-in that is done", text: "Accounts, password reset, a second step and passkeys, ready from the first start.", shot: "login" },
      { title: "Roles and permissions", text: "Decide per page and per action what each role may do.", shot: "roles" },
      { title: "One tenant or many", text: "The same app serves one company or many customers, each with its own people and data.", shot: "tenant" },
      { title: "Settings without code", text: "Sign-ups, second step, app name, email and file storage are set in the browser.", shot: "site" },
    ],
    install: {
      note: "On Ubuntu or Debian. Then open http://localhost:3000.",
      code: "sudo apt-get update && sudo apt-get install -y git\ngit clone https://github.com/alterbytedev/alterbyte-saas-kit.git\ncd alterbyte-saas-kit\n./scripts/install-dev.sh",
    },
    shots: [
      ...shots("Dashboard", [["dashboard", "Overview with charts"]]),
      ...shots("Accounts and access", [["login", "Sign in"], ["roles", "Roles and permissions"], ["tenant", "Tenant and members"], ["site", "Site settings"]]),
    ],
  },
  {
    slug: "dense-ui",
    name: "Alterbyte UI",
    kind: "UI components",
    tagline:
      "Dense UI components for ops consoles and admin apps. React and TypeScript, ready for Tailwind CSS.",
    overview: [
      "Screens for people who work in them all day: data grids, trees, tabs, charts and forms that show a lot at once and stay readable.",
      "Three densities, light and dark. Parts are added to your own project with the shadcn command, so the code is yours.",
    ],
    cover: { text: "DENSE UI", topic: "web development" },
    facts: [
      ["Stack", "React 19, TypeScript"],
      ["Densities", "24, 28 and 32 px"],
      ["License", "MIT"],
    ],
    links: [{ label: "Docs and live demo", href: "https://denseui.alterbytelabs.com" }],
    hero: "console",
    picks: ["dashboard-2", "dashboard-3", "list"],
    features: [
      { title: "Data grid", text: "Sort, filter, select ranges, pin and hide columns, edit cells and export to CSV.", shot: "list" },
      { title: "Charts and status", text: "Time, bar and pie charts, meters and sparklines, each with its numbers.", shot: "dashboard-3" },
      { title: "Work screens", text: "Panels, task lists and chat for the moment something goes wrong.", shot: "dashboard-2" },
      { title: "Long forms", text: "Fields, pickers and a summary that stay compact and aligned.", shot: "form" },
    ],
    install: {
      note: "In a Next.js app. One part instead of all: @alterbyte/data-grid.",
      code: "npx shadcn@latest init\nnpx shadcn@latest registry add @alterbyte=https://denseui.alterbytelabs.com/r/{name}.json\nnpx shadcn@latest add @alterbyte/all",
    },
    shots: [
      ...shots("Dashboards", [["console", "Database console"], ["dashboard-2", "Incident workspace"], ["dashboard-3", "Sales overview"]]),
      ...shots("Screens", [["list", "List and detail"], ["form", "Long form"], ["settings", "Settings"], ["login", "Sign in"]]),
    ],
  },
];
