document.addEventListener('DOMContentLoaded', init);

async function init() {
    try {

        const response = await fetch('../config.json');
        const config = await response.json();

        renderNavigation(config, 'contact');
        renderContact(config.contact);

    } catch (error) {
        console.error('Failed to load config:', error);
    }
}


function renderContact(contact) {
    document.getElementById('contact-container').innerHTML = `
        <section class="contact-page">

            <div class="contact-layout">

                <div class="contact-title">
                    <h1> STORIES </br> WITHOUT A </br> <span> TITLE </span>,YET.</h1>
                </div>

                <div class="content">
                    <p> Specchio Films is a production company developing narrative, documentary and branded work driven by human stories. Our aim is to craft films that resonate emotionally while provoking thought and dialogue.</p>
                </div>

                <div class="contact-social">

                    <span>FOLLOW</span>

                    <a href="${contact.socials.instagram}" target="_blank">
                        Instagram
                    </a>

                    <a href="${contact.socials.linkedin}" target="_blank">
                        LinkedIn
                    </a>

                    <a href="${contact.socials.vimeo}" target="_blank">
                        Vimeo
                    </a>

                </div>

            </div>

        </section>
    `;
}