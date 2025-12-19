function generate_table(event) {
    event.preventDefault()

    const table = Number(document.getElementById("table").value)
    const start = Number(document.getElementById("start").value)
    const end = Number(document.getElementById("end").value)

    let output = document.getElementById("tableResult")
    output.innerHTML = ""

    for (let i = +start; i <= +end; i++) {
        const result = `${table} X ${i} = ${i * table}</br> `

        output.innerHTML += result
    }
}

// All inputs pe Enter key support
['table', 'start', 'end'].forEach(id => {
    document.getElementById(id).addEventListener('keypress', (e) => {
        if (e.key === 'Enter') generate_table(e);
    });
});

// Theme toggle
const themeBtn = document.getElementById('themeToggle');
const icon = themeBtn.querySelector('i');

// Load saved theme
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    icon.className = 'fas fa-sun';
    themeBtn.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
}

// Toggle theme
themeBtn.addEventListener('click', function () {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
        icon.className = 'fas fa-sun';
        this.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
        localStorage.setItem('theme', 'light');
    } else {
        icon.className = 'fas fa-moon';
        this.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
        localStorage.setItem('theme', 'dark');
    }
});