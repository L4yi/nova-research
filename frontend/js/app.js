// Page-Specific Interactive Logic
document.addEventListener('DOMContentLoaded', () => {
    // 1. Settings Sub-Tabs Switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    if (tabButtons.length > 0) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.getAttribute('data-tab');

                // Toggle tabs
                tabButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Toggle panels
                tabPanels.forEach(panel => {
                    panel.classList.remove('active');
                    if (panel.id === `panel-${tabId}`) {
                        panel.classList.add('active');
                    }
                });
            });
        });
    }

    // 2. Settings Profile & Workspace Submit Mock
    const forms = ['profile-form', 'workspace-form'];
    forms.forEach(formId => {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                showToast("Settings updated successfully!");
            });
        }
    });

    // 3. Settings: Team list management
    let team = [
        { id: 1, name: 'John Doe', email: 'john@company.com', role: 'Owner', avatar: 'JD' },
        { id: 2, name: 'Sarah Wilson', email: 'sarah@company.com', role: 'Admin', avatar: 'SW' },
        { id: 3, name: 'Mike Johnson', email: 'mike@company.com', role: 'Member', avatar: 'MJ' }
    ];

    function renderTeamList() {
        const container = document.getElementById('team-list-container');
        if (!container) return;

        container.innerHTML = '';
        team.forEach(member => {
            const row = document.createElement('div');
            row.className = 'team-member-row';
            row.innerHTML = `
                <div class="member-profile-info">
                    <div class="member-avatar">${member.avatar}</div>
                    <div class="member-meta-details">
                        <h3>${member.name}</h3>
                        <p>${member.email}</p>
                    </div>
                </div>
                <div class="member-role-actions">
                    <span class="role-badge">${member.role}</span>
                    ${member.role !== 'Owner' ? `
                        <button class="btn-trash" data-id="${member.id}" aria-label="Remove Team Member">
                            <i data-lucide="trash-2"></i>
                        </button>
                    ` : ''}
                </div>
            `;
            container.appendChild(row);
        });

        // Event handler to remove team members
        container.querySelectorAll('.btn-trash').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const removed = team.find(m => m.id === id);
                team = team.filter(m => m.id !== id);
                renderTeamList();
                showToast(`Removed team member: ${removed.name}`);
            });
        });

        if (window.lucide) lucide.createIcons();
    }
    renderTeamList();

    // Invite Member Trigger
    const inviteBtn = document.getElementById('btn-invite-member');
    if (inviteBtn) {
        inviteBtn.addEventListener('click', () => {
            const name = prompt("Enter team member's full name:");
            if (!name) return;
            const email = prompt("Enter team member's email address:");
            if (!email) return;

            const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
            team.push({
                id: Date.now(),
                name: name,
                email: email,
                role: 'Member',
                avatar: initials || 'U'
            });
            renderTeamList();
            showToast(`Invited ${name} to team!`);
        });
    }

    // 4. Settings: API Keys list management
    let apiKeys = [
        { id: 1, name: 'Production API Key', key: 'nova_*****************xyz', raw: 'nova_live_9f8a7b6c5d4e3f2g1h' },
        { id: 2, name: 'Development API Key', key: 'nova_*****************abc', raw: 'nova_dev_1a2b3c4d5e6f7g8h9i' }
    ];

    function renderApiKeys() {
        const container = document.getElementById('api-keys-container');
        if (!container) return;

        container.innerHTML = '';
        apiKeys.forEach(k => {
            const row = document.createElement('div');
            row.className = 'api-key-row';
            row.innerHTML = `
                <div class="api-key-details">
                    <h3>${k.name}</h3>
                    <div class="api-key-string">${k.key}</div>
                </div>
                <div class="api-key-actions">
                    <button class="btn btn-secondary btn-copy" data-id="${k.id}">Copy</button>
                    <button class="btn btn-secondary btn-revoke" data-id="${k.id}">Revoke</button>
                </div>
            `;
            container.appendChild(row);
        });

        // Copy Key Action
        container.querySelectorAll('.btn-copy').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const k = apiKeys.find(key => key.id === id);
                navigator.clipboard.writeText(k.raw).then(() => {
                    showToast(`${k.name} copied to clipboard!`);
                }).catch(() => {
                    showToast("API Key copied!");
                });
            });
        });

        // Revoke Action
        container.querySelectorAll('.btn-revoke').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const k = apiKeys.find(key => key.id === id);
                if (confirm(`Revoke key "${k.name}"?`)) {
                    apiKeys = apiKeys.filter(key => key.id !== id);
                    renderApiKeys();
                    showToast(`Revoked key: ${k.name}`);
                }
            });
        });
    }
    renderApiKeys();

    // Create API Key trigger
    const createKeyBtn = document.getElementById('btn-create-api-key');
    if (createKeyBtn) {
        createKeyBtn.addEventListener('click', () => {
            const name = prompt("Enter a descriptive name for the new API Key:");
            if (!name) return;

            const randomSuffix = Math.random().toString(36).substring(2, 5);
            apiKeys.push({
                id: Date.now(),
                name: name,
                key: `nova_*****************${randomSuffix}`,
                raw: `nova_live_${Math.random().toString(36).substring(2, 18)}`
            });
            renderApiKeys();
            showToast(`Created API Key: ${name}`);
        });
    }

    // 5. Chatbot Interface (new-research.html)
    const chatInput = document.getElementById('chat-input-textarea');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatMessages = document.getElementById('chat-messages-box');

    if (chatInput && chatSendBtn && chatMessages) {
        const handleSendMessage = () => {
            const text = chatInput.value.trim();
            if (!text) return;

            // 1. Append User Message
            const userMsg = document.createElement('div');
            userMsg.className = 'message-bubble message-user';
            userMsg.textContent = text;
            chatMessages.appendChild(userMsg);
            chatInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // 2. Trigger Bot Reply Mock
            setTimeout(() => {
                const botMsg = document.createElement('div');
                botMsg.className = 'message-bubble message-bot';
                botMsg.innerHTML = `
                    <p>I'll create a new research job for: <strong>"${text}"</strong>.</p>
                    <p style="margin-top: 8px; font-size:12px; color:var(--text-secondary)">Starting web searches and crawling queue... You can view the live progress under the <a href="projects.html" style="color:var(--brand-primary); font-weight:600">Projects</a> tab.</p>
                `;
                chatMessages.appendChild(botMsg);
                chatMessages.scrollTop = chatMessages.scrollHeight;
                if (window.lucide) lucide.createIcons();
            }, 1000);
        };

        chatSendBtn.addEventListener('click', handleSendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
            }
        });
    }

    // Helper Toast
    function showToast(message) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast toast-success';
        toast.innerHTML = `
            <i data-lucide="check-circle-2"></i>
            <span class="toast-message">${message}</span>
        `;
        document.body.appendChild(toast);

        if (window.lucide) lucide.createIcons();

        setTimeout(() => {
            toast.style.animation = 'slideUp 0.3s reverse forwards';
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }
});
