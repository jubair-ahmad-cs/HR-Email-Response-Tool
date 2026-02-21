const form = document.getElementById("form");
const previewBtn = document.getElementById("previewBtn");
const previewBox = document.getElementById("preview");

previewBtn.onclick = function () {

    const name = document.getElementById("name").value.trim();
    const position = document.getElementById("position").value.trim();
    const statusInput = document.querySelector("input[name='status']:checked");

    if (!name || !position || !statusInput) {
        alert("Please fill required fields first");
        return;
    }

    let text = "";

    if (statusInput.value === "Selected") {
        text =
            "Dear " + name + ",\n\n" +
            "We are pleased to inform you that you have been selected for the position of " + position + ".\n\n" +
            "Please reply to confirm your acceptance.\n\n" +
            "Best regards,\nHR Team";
    } else {
        text =
            "Dear " + name + ",\n\n" +
            "Thank you for applying for the position of " + position + ".\n\n" +
            "We regret to inform you that we are moving forward with other candidates.\n\n" +
            "Best regards,\nHR Team";
    }

    previewBox.innerText = text;
};

form.onsubmit = async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const position = document.getElementById("position").value.trim();
    const statusInput = document.querySelector("input[name='status']:checked");

    if (!name || !email || !position || !statusInput) {
        alert("All fields are required");
        return;
    }

    try {
        const response = await fetch("/send-mail", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name,
                email: email,
                position: position,
                status: statusInput.value
            })
        });

        const result = await response.json();

        if (result.ok) {
            alert("Successfully sent to recipient");
            form.reset();
            previewBox.innerText = "";
        } else {
            alert("Email sending failed");
        }

    } catch (error) {
        alert("Server error");
    }
};