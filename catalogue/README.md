# Catalogue photos

Everything in this folder appears on **ozobags.com/catalogue/**.

## Folders = categories, file names = bag names

```
catalogue/
  1 Corporate Gifting/
    1 Executive Gift Set.jpg      -> shown as "Executive Gift Set"
    2 Conference-Bag.jpg          -> shown as "Conference Bag"
  2 Laptop Bags/
    Slim-Laptop-Sleeve.jpg        -> shown as "Slim Laptop Sleeve"
```

- Each folder is a category tab. The folder name is the tab name.
- Each photo is one bag. The file name (without `.jpg`) is the bag's name.
  Dashes and underscores become spaces.
- A number at the start only sets the order and is not shown, so
  `1 Corporate Gifting` comes before `2 Laptop Bags`.
- JPG, PNG and WebP all work. Photos straight from a phone or camera are fine:
  they are resized automatically.

## Add photos on github.com

1. **Add to an existing category:** open its folder, click
   **Add file -> Upload files**, drag the photos in, and click **Commit changes**.
2. **New category:** on your computer, make a folder named like `6 Backpacks`
   with the photos inside. Open this `catalogue` folder on github.com, click
   **Add file -> Upload files**, drag the whole folder in, and click
   **Commit changes**.
3. Wait for the green check under the repo's **Actions** tab (about a minute).
4. In cPanel: **Git Version Control -> Manage -> Pull or Deploy ->
   Update from Remote -> Deploy HEAD Commit**.

To remove a bag, open its photo here and delete it (trash icon), then do steps 3-4.
To rename a bag, rename the file.
