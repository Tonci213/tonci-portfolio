# Tonci Rafael Portfolio

Static GitHub Pages edition of Tonci Y. Rafael's digital portfolio. It includes the floating Highlighted Projects welcome, all existing project details, local portrait, and original educational video files.

## Publish with GitHub Pages

1. Push the repository files to the `main` branch.
2. In **Settings → Pages**, select **Deploy from a branch**.
3. Choose `main` and the `/docs` folder, then click **Save**.
4. Use the website URL displayed in GitHub Pages after deployment.

The prebuilt `docs/` folder can be served without Node.js or a server. To edit the site, change the files in `src/` and run `npm install` followed by `npm run build`. Commit the refreshed `docs/` output. The original portrait and videos are stored directly in `docs/profile-gallery/` and `docs/media/`; subsequent builds preserve these files. All local asset paths are relative so the site also works at a GitHub project URL.

External interactive demos and embedded resources still link to their existing providers.
