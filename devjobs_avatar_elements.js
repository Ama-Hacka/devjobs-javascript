class DevJobsAvatar extends HTMLElement {
    constructor() { 
        super();
        this.attachShadow({ mode: 'open' });

    }
    createUrl(service, username) {
        return `https://unavatar.io/${service}/${username}`;
    }
    render() {
        const service = this.getAttribute('service') || 'youtube';
        const username = this.getAttribute('username') || 'amahacka';
        const size = this.getAttribute('size') || '40';
        const url = this.createUrl(service, username);
       
        this.shadowRoot.innerHTML = `
        <style>
            .avatar-image {
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                border: 1px solid #ffffff;
            }
        </style>
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="margin: 0; color: white;">amahacka</span>
            <img class="avatar-image" src="${url}" alt=" Avatar de ${username}" />
        </div>
        `;
    }
    
    connectedCallback() {
        console.log('DevJobsAvatar connected to DOM');
        this.render();
    }
}



customElements.define('devjobs-avatar', DevJobsAvatar);
