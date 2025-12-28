fetch('data/projects.json')
  .then(res => res.json())
  .then(projects => {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';

    projects.forEach(project => {
      const col = document.createElement('div');
      col.className = 'col';

      col.innerHTML = `
        <div class="card h-100 shadow-sm border-0">
          <div class="card-img-top-wrapper">
            <img src="${project.image}" class="card-img-top" alt="${project.title}">
          </div>
          <div class="card-body d-flex flex-column">
            <h5 class="card-title text-primary">${project.title}</h5>
            <p class="card-text flex-grow-1">${project.description}</p>
            <button class="btn btn-outline-primary mt-auto" 
                    data-bs-toggle="modal" data-bs-target="#projectModal" 
                    data-title="${project.title}" data-details="${project.details}">
              Подробнее
            </button>
          </div>
        </div>
      `;
      container.appendChild(col);
    });
  });

// Модальное окно для деталей проекта
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.createElement('div');
  modal.innerHTML = `
    <div class="modal fade" id="projectModal" tabindex="-1" aria-labelledby="projectModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="projectModalLabel"></h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" id="projectModalBody"></div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const modalElement = document.getElementById('projectModal');
  modalElement.addEventListener('show.bs.modal', event => {
    const button = event.relatedTarget;
    modalElement.querySelector('#projectModalLabel').textContent = button.getAttribute('data-title');
    modalElement.querySelector('#projectModalBody').textContent = button.getAttribute('data-details');
  });
});
