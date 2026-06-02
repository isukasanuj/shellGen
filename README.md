# 🐚 ShellGen — Reverse Shell Generator

> A fast, clean, browser-based reverse shell generator built for penetration testers and CTF players.  
> Built with React + Vite. No backend. No tracking. Runs 100% in the browser.

---

## ✨ Features

| Feature | Description |
|---|---|
| **50+ Payloads** | Reverse shells, bind shells, web shells, MSFvenom commands, listeners, TTY upgrades |
| **Tool Filter** | Filter shells by what's available on the target — bash, python, nc, socat, php, perl, ruby, node, powershell, openssl |
| **OS Filter** | Filter by target OS — Linux, Windows, macOS, Android |
| **Encoding** | None, Base64, URL encode, Double URL, Hex (`\x`) |
| **Favorites** | Star shells and export them as a `.txt` file with your IP/port pre-filled |
| **Copy History** | Tracks the last 12 shells you copied |
| **Shareable URL** | Encodes your LHOST/LPORT into the URL for easy sharing |
| **Byte Counter** | Shows payload size — useful in injection contexts with length limits |
| **TTY Upgrade Guide** | Step-by-step shell stabilization (Python pty, script, socat, pwncat) |
| **3 Themes** | Dark, Light, Matrix (green terminal) |
| **Keyboard Shortcut** | `Ctrl+K` to focus search from anywhere |
| **Offline Ready** | No API calls — everything runs locally |

---

## 📦 Payload Categories

### ← Reverse Shells
Bash, Python 2/3, PHP (exec/system/passthru/proc_open), Perl, Ruby, Node.js, Java, Golang, Groovy, Lua, AWK, Socat (plain + PTY + SSL), Netcat (traditional/OpenBSD/BusyBox), Ncat, OpenSSL, PowerShell (TCP/Base64/Hidden), Telnet, R, Dart, Xterm

### → Bind Shells
Netcat, Netcat (mkfifo), Socat PTY, Python 3, PowerShell, Perl

### # Web Shells
PHP (simple, multi-function, POST stealthy, image disguise), ASPX (IIS), JSP (Tomcat), Python CGI, Perl CGI, ColdFusion, Node.js (Express)

### ⚡ MSFvenom
Linux x64/x86 Meterpreter, Windows x64 Meterpreter/Shell/PowerShell/DLL, PHP Meterpreter, ASPX (IIS), WAR (Tomcat), Android APK, macOS, Python — staged + stageless — includes MSF handler and post-exploit steps

### ◎ Listeners
Netcat, Netcat + rlwrap, Ncat, Ncat SSL, Socat PTY, Socat SSL, OpenSSL s_server, MSF multi/handler, pwncat-cs

### $ TTY Upgrade
Python 3 PTY, Python 2 PTY, script utility, Socat full PTY, rlwrap quick fix, pwncat automatic upgrade

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
git clone https://github.com/YOUR_USERNAME/shellgen.git
cd shellgen
npm install
npm run dev
```

Open **http://localhost:5173**

### Build for Production

```bash
npm run build
# output in /dist — deploy to any static host (GitHub Pages, Netlify, Vercel)
```

---

## 🖥️ Usage

1. **Set your LHOST and LPORT** in the left sidebar
2. **Pick a category** — Reverse Shells, Bind Shells, Web Shells, MSFvenom, Listeners, or TTY Upgrade
3. **Filter** by target OS and available tools
4. **Search** with `Ctrl+K`
5. **Click Copy** — payload is in your clipboard with your IP/port already filled in
6. **Star shells** you use often and export them all at once as a `.txt` file

---

## 🛠️ Tech Stack

- **React 18** — UI components
- **Vite 5** — dev server + build tool
- **Pure CSS** — no UI framework, custom dark/light/matrix themes
- **JetBrains Mono** — monospace font for payloads
- **localStorage** — persists IP, port, favorites, theme across sessions

---

## 📁 Project Structure

```
shellgen/
├── public/
│   └── isuk4-logo.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx        # top bar + author badge
│   │   ├── Sidebar.jsx       # LHOST, LPORT, encoding, category, OS filter
│   │   ├── FilterBar.jsx     # search + tool filter
│   │   ├── ShellCard.jsx     # reverse/bind shell card
│   │   ├── MsfCard.jsx       # MSFvenom card (3-tab: gen/handler/post)
│   │   ├── WebShellCard.jsx  # web shell card with download
│   │   ├── ListenerCard.jsx  # listener card
│   │   ├── TtyCard.jsx       # step-by-step TTY upgrade card
│   │   └── Toast.jsx         # bottom notification system
│   ├── data/
│   │   ├── shells.js         # 39 reverse + bind shells
│   │   ├── webshells.js      # 9 web shells
│   │   ├── msfvenom.js       # 13 MSFvenom payloads
│   │   ├── listeners.js      # 9 listeners
│   │   └── tty.js            # 6 TTY upgrade techniques
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

---

## ⚠️ Disclaimer

This tool is intended for **authorized penetration testing, CTF competitions, and security research only**.  
Do not use against systems you do not have explicit permission to test.  
The author assumes no liability for misuse.

---

## 👤 Author

**isuk4**  
Built for the security community.

---

## 🙏 Credits & Inspiration

- [revshells.com](https://revshells.com) — original concept by [0dayCTF](https://github.com/0dayCTF/reverse-shell-generator)
- [PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings) — payload reference
- [GTFOBins](https://gtfobins.github.io) — Unix binary exploitation reference

---

## 📄 License

MIT — free to use, modify, and distribute.
