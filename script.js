        document.addEventListener('DOMContentLoaded', function() {
            const filterHari = document.getElementById('filter-hari');
            const searchInput = document.getElementById('search');
            const table = document.getElementById('jadwal-table');
            const rows = table.getElementsByTagName('tr');
            const themeToggle = document.getElementById('theme-toggle');
            
            // Fungsi filter tabel
            function filterTable() {
                const hariValue = filterHari.value.toLowerCase();
                const searchValue = searchInput.value.toLowerCase();
                
                for (let i = 1; i < rows.length; i++) {
                    const cells = rows[i].getElementsByTagName('td');
                    const hari = cells[2].textContent.toLowerCase();
                    const mataKuliah = cells[1].textContent.toLowerCase();
                    const dosen = cells[6].textContent.toLowerCase();
                    const lokal = cells[5].textContent.toLowerCase();
                    const semester = cells[4].textContent.toLowerCase();
                    
                    const hariMatch = hariValue === '' || hari === hariValue;
                    const searchMatch = searchValue === '' || 
                                        mataKuliah.includes(searchValue) || 
                                        dosen.includes(searchValue) ||
                                        lokal.includes(searchValue) ||
                                        semester.includes(searchValue);
                    
                    if (hariMatch && searchMatch) {
                        rows[i].style.display = '';
                    } else {
                        rows[i].style.display = 'none';
                    }
                }
            }
            
            // Fungsi toggle dark mode
            function toggleDarkMode() {
                document.body.classList.toggle('dark-mode');
                if (document.body.classList.contains('dark-mode')) {
                    themeToggle.textContent = '☀️';
                    localStorage.setItem('theme', 'dark');
                } else {
                    themeToggle.textContent = '🌙';
                    localStorage.setItem('theme', 'light');
                }
            }
            
            // Event listeners untuk filter
            filterHari.addEventListener('change', filterTable);
            searchInput.addEventListener('keyup', filterTable);
            
            // Event listener untuk dark mode toggle
            themeToggle.addEventListener('click', toggleDarkMode);
            
            // Cek preferensi tema yang disimpan
            if (localStorage.getItem('theme') === 'dark') {
                document.body.classList.add('dark-mode');
                themeToggle.textContent = '☀️';
            }
        });