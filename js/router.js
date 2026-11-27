fetch('./config.json', { cache: 'no-store' })
  .then(response => response.json())
  .then(async config => {
    let targetFolder;

    switch (config.mode) {
      case 'maintenance':
        targetFolder = 'maintenance';
        break;

      case 'live':
        targetFolder = 'site';
        break;

      default:
        console.error(`Unknown mode: ${config.mode}`);
        targetFolder = 'maintenance';
    }

    // Fetch the target folder's index.html without changing the URL
    const pageResponse = await fetch(`./${targetFolder}/index.html`);
    let html = await pageResponse.text();

    // Inject <base> so all relative paths (CSS, JS, ../config.json, images) resolve inside /site/ or /maintenance/
    html = html.replace('<head>', `<head>\n  <base href="./${targetFolder}/">`);

    // Render the page in-place at the root URL
    document.open();
    document.write(html);
    document.close();
  })
  .catch(error => {
    console.error('Failed to load config:', error);
  });
