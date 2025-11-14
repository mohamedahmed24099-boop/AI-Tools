// تبديل الوضع الداكن / الفاتح
const modeBtn = document.getElementById("modeBtn");

modeBtn.onclick = () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        modeBtn.textContent = "☀️";
    } else {
        modeBtn.textContent = "🌙";
    }
};

// البحث بين الأدوات
const searchInput = document.getElementById("searchInput");
const tools = document.querySelectorAll(".tool-card");

searchInput.addEventListener("input", function () {
    let value = this.value.toLowerCase();

    tools.forEach(tool => {
        let name = tool.dataset.name.toLowerCase();
        if (name.includes(value)) {
            tool.style.display = "block";
        } else {
            tool.style.display = "none";
        }
    });
});
