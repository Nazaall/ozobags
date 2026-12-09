# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/9d36d2d4-f9bb-4136-b03d-f8bfcc43cf88

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/9d36d2d4-f9bb-4136-b03d-f8bfcc43cf88) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How do I add bags to the catalogue?

Upload photos into the `catalogue/` folder (one subfolder per category). See
[catalogue/README.md](catalogue/README.md), then deploy as below.

## How do I deploy to ozobags.com?

The site is hosted on cPanel and deployed from this repo.

1. Push your change to `main` (or edit a file on github.com).
2. Wait for the **Build site** workflow under the repo's **Actions** tab to finish
   (about a minute). It builds the site and commits the result into `site/`.
3. In cPanel, open **Git Version Control → Manage → Pull or Deploy**, click
   **Update from Remote**, then **Deploy HEAD Commit**.

The deploy (`.cpanel.yml`) copies `site/` into `public_html`. Do not edit `site/`
by hand; it is rebuilt on every push. Do not change files directly in
`public_html` either: the next deploy replaces them. Put images and other files in
`public/` or `src/assets/` instead.
