document.addEventListener('DOMContentLoaded', init);

async function init() {
    try {

        const projectId =
            new URLSearchParams(window.location.search)
                .get('id');

        const response = await fetch('../config.json');
        const config = await response.json();

        const project =
            config.projects.find(
                project => project.slug === projectId
            );

        if (!project) {
            renderNotFound();
            return;
        }

        renderNavigation(config, '',  '../');
        renderProject(project);

    } catch (error) {
        console.error('Failed to load project:', error);
    }
}


function renderProject(project) {

    document.getElementById('project-container').innerHTML = `

        <section class="project-hero">

            <img
                src="../${project.image}"
                alt="${project.title}"
            >

        </section>

        <section class="project-content">

            <div class="project-content-inner">

                ${project.type ? `
                    <p class="project-type">
                        ${project.type}
                    </p>
                ` : ''}

                <h1>
                    ${project.title}
                </h1>

                ${project.logline ? `
                    <p class="project-logline">
                        ${project.logline}
                    </p>
                ` : ''}

                ${project.synopsis ? `
                    <div class="project-synopsis">
                        <p>
                            ${project.synopsis}
                        </p>
                    </div>
                ` : ''}

            </div>

        </section>

    `;
}

function renderNotFound() {

    document.getElementById('project-container').innerHTML = `
        <section class="project-content">

            <h1>
                Project not found
            </h1>

            <p>
                The requested project does not exist.
            </p>

        </section>
    `;
}