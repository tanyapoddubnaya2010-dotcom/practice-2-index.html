
const form = document.getElementById("myForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const like = document.querySelector('input[name="like"]:checked');
    const education = document.getElementById("education").value;
    const subject = document.getElementById("subject").value;
    const comment = document.getElementById("comment").value;

    result.innerHTML = `
        <p>Дякуємо за заповнення анкети, ${name}!</p>
        <p>Вподобання: ${like ? like.value : "Не вказано"}</p>
        <p>Навчання: ${education}</p>
        <p>Улюблений предмет: ${subject || "Не вказано"}</p>
        <p>Хочу вивчити: ${comment || "Не вказано"}</p>
    `;
});

form.addEventListener("reset", function() {
    result.innerHTML = "";
});
