# GitHub setup for Frequency Pocket Tool

## One-time: sign in to GitHub on this Mac

1. Open: https://github.com/login/device
2. Sign in (or create an account at https://github.com/signup)
3. Enter the one-time code shown in the terminal from `gh auth login`
4. Authorize GitHub CLI

Check status anytime:

```bash
export PATH="$HOME/.local/bin:$PATH"
gh auth status
```

## Share this project

After you are logged in, from this folder:

```bash
export PATH="$HOME/.local/bin:$PATH"
cd ~/WirelessSuggestions
git add .
git commit -m "Initial commit: Frequency Pocket Tool"
gh repo create frequency-pocket-tool --public --source=. --remote=origin --push
```

That creates a public GitHub repo and uploads the project. Share the URL GitHub prints.

## Other computers

```bash
gh repo clone YOUR_USERNAME/frequency-pocket-tool
cd frequency-pocket-tool
./start.command
```

Or download the ZIP from the repo’s green **Code** button on GitHub.
