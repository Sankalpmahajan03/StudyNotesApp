document.addEventListener('DOMContentLoaded', () => {
    const treeContainer = document.getElementById('tree-container');
    const contentTitle = document.getElementById('content-title');
    const markdownViewer = document.getElementById('markdown-viewer');
    const sidebar = document.querySelector('.sidebar');
    const toggleSidebar = document.getElementById('toggle-sidebar');

    // Toggle Sidebar on Mobile
    toggleSidebar.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // 1. Build the Tree
    function buildTree(data, parentElement) {
        const ul = document.createElement('ul');
        ul.className = 'tree-node';

        data.forEach(item => {
            const li = document.createElement('li');

            // Node Item (The clickable part)
            const nodeItem = document.createElement('div');
            nodeItem.className = 'node-item';

            const titleSpan = document.createElement('span');
            titleSpan.textContent = item.title;
            nodeItem.appendChild(titleSpan);

            // Add Click Event
            nodeItem.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent bubbling

                // Highlight active node
                document.querySelectorAll('.node-item').forEach(el => el.classList.remove('active'));
                nodeItem.classList.add('active');

                // If it has children, toggle expand/collapse
                if (item.children) {
                    const childrenContainer = li.querySelector('.node-children');
                    const arrow = nodeItem.querySelector('.arrow');
                    if (childrenContainer) {
                        childrenContainer.classList.toggle('expanded');
                        arrow.classList.toggle('expanded');
                    }
                }

                // If it has a file, load it
                if (item.file) {
                    loadMarkdown(item.file);
                    contentTitle.textContent = item.title;
                    // On mobile, close sidebar after selection
                    if (window.innerWidth <= 768) {
                        sidebar.classList.remove('open');
                    }
                }
            });

            // Add Arrow if children exist
            if (item.children) {
                const arrow = document.createElement('span');
                arrow.className = 'arrow';
                arrow.textContent = '▶';
                nodeItem.appendChild(arrow);
                li.appendChild(nodeItem);

                // Recursive call for children
                const childrenContainer = document.createElement('div');
                childrenContainer.className = 'node-children';

                // Nest children
                const childUl = buildTree(item.children, childrenContainer);
                childrenContainer.appendChild(childUl);
                li.appendChild(childrenContainer);
            } else {
                li.appendChild(nodeItem);
            }

            ul.appendChild(li);
        });

        return ul;
    }

    // Initialize Tree
    const treeRoot = buildTree(studyData, treeContainer);
    treeContainer.appendChild(treeRoot);


    // 2. Load Markdown Content
    async function loadMarkdown(filePath) {
        markdownViewer.innerHTML = '<p>Loading...</p>';
        try {
            const response = await fetch(filePath);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const text = await response.text();

            // Render Markdown using marked.js
            // If marked isn't loaded (offline), fallback to simple text
            if (typeof marked !== 'undefined') {
                markdownViewer.innerHTML = marked.parse(text);
            } else {
                markdownViewer.innerHTML = `<pre>${text}</pre>`;
                console.warn('Marked.js not loaded. Displaying raw text.');
            }

        } catch (error) {
            console.error('Error loading file:', error);
            markdownViewer.innerHTML = `
                <div style="color: red; padding: 20px; background: #fee2e2; border-radius: 8px;">
                    <h3>Error Loading Note</h3>
                    <p>Could not load <strong>${filePath}</strong>.</p>
                    <p><strong>Reason:</strong> ${error.message}</p>
                    <br>
                    <p><strong>Common Fix for Local Testing:</strong></p>
                    <ul>
                        <li>Browsers block local file access via <code>fetch()</code> (CORS policy).</li>
                        <li>Please run this folder using a local server.</li>
                        <li>Examples:
                            <ul>
                                <li>VS Code: Right-click index.html -> <strong>Open with Live Server</strong></li>
                                <li>Python: <code>python -m http.server</code> in terminal</li>
                                <li>Node: <code>npx http-server</code></li>
                            </ul>
                        </li>
                    </ul>
                </div>
            `;
        }
    }
});
