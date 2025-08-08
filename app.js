// Drag and drop functionality
        let draggedItem = null;

        document.getElementById('addItemForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const value = document.getElementById('itemInput').value.trim();
            if (value) {
                const item = document.createElement('div');
                item.className = 'item';
                item.textContent = value;
                item.draggable = true;
                item.addEventListener('dragstart', function() {
                    draggedItem = item;
                });
                item.addEventListener('dragend', function() {
                    draggedItem = null;
                });
                document.getElementById('tier-D').appendChild(item);
                document.getElementById('itemInput').value = '';
            }
        });

        document.querySelectorAll('.tier-items').forEach(tier => {
            tier.addEventListener('dragover', function(e) {
                e.preventDefault();
            });
            tier.addEventListener('drop', function(e) {
                e.preventDefault();
                if (draggedItem) {
                    tier.appendChild(draggedItem);
                }
            });
        });

        function updateStats() {
            const tiers = ['S','A','B','C','D'];
            let html = '';
            let total = 0;
            tiers.forEach(tier => {
                const count = document.getElementById('tier-' + tier).children.length;
                total += count;
                html += `<span style="font-weight:bold;">${tier}</span>: ${count} elemento(s)<br>`;
            });
            html += `<span style="font-weight:bold;">Total</span>: ${total} elemento(s)`;
            document.getElementById('statsContent').innerHTML = html;
        }

        // Botón de reinicio
        document.getElementById('resetBtn').addEventListener('click', function() {
            const tiers = ['S','A','B','C','D'];
            tiers.forEach(tier => {
                document.getElementById('tier-' + tier).innerHTML = '';
            });
            updateStats();
        });