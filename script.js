
const form = document.getElementById("requestForm");
const message = document.getElementById("formMessage");

const WEBHOOK_URL = "https://transformation-publicly-abraham-fill.trycloudflare.com/webhook/f641bddc-8d5a-44e6-b72f-825d66bb672a";

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        service: form.service.value.trim(),
        budget: Number(form.budget.value)
    };

    message.textContent = "Wysyłanie zgłoszenia...";
    message.style.color = "#ffffff";

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Błąd serwera");
        }

        message.textContent = "Zgłoszenie zostało wysłane!";
        message.style.color = "#65b98a";
        form.reset();

    } catch (error) {
        message.textContent = "Nie udało się wysłać zgłoszenia. Spróbuj ponownie.";
        message.style.color = "#ff6464";
        console.error(error);
    }
});
