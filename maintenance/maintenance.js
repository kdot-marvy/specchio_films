document.addEventListener('DOMContentLoaded', async () => {
  try {
    const config = await getConfig();
    const data = config;
    
    const maintenance = config.maintenance;
    if(maintenance){
      const logo = document.getElementById('logo');
      logo.src = `../${config.branding.logo_lg}`;
      logo.alt = `${config.branding.name} Logo`;
      document.getElementById('description').textContent = maintenance.description;
      const emailLink = document.getElementById('email-link');
      emailLink.textContent = maintenance.email;
      emailLink.href = `mailto:${maintenance.email}`;
      document.getElementById('location').textContent =  maintenance.location;
      document.getElementById('status').textContent = maintenance.status;
      document.getElementById('copyright').textContent = maintenance.copyright;
    }

    const socials = data.social;
    console.log(data,socials)
    if(socials){
      const instagramLink = document.getElementById('instagram-link');
      instagramLink.textContent = socials.instagram.label;
      instagramLink.href = socials.instagram.url;
    }


  } catch (error) {
    console.error('Failed to initialize maintenance page:', error);
  }
});