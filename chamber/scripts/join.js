document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

const navbutton = document.querySelector('#ham-btn');
const navlinks = document.querySelector('#navigation');

navbutton.addEventListener('click', () => {
    navbutton.classList.toggle('show');
    navlinks.classList.toggle('show');
});

const timestampField = document.querySelector("#timestamp");

if (timestampField) {
    timestampField.value = new Date().toISOString();

    const npOpen = document.querySelector("#npOpen");
    const npDialog = document.querySelector("#npDialog");
    const npClose = document.querySelector("#npClose");

    npOpen.addEventListener("click", () => {
        npDialog.showModal();
    });
    npClose.addEventListener("click", () => {
        npDialog.close();
    });

    const bronzeOpen = document.querySelector("#bronzeOpen");
    const bronzeDialog = document.querySelector("#bronzeDialog");
    const bronzeClose = document.querySelector("#bronzeClose");

    bronzeOpen.addEventListener("click", () => {
        bronzeDialog.showModal();
    });
    bronzeClose.addEventListener("click", () => {
        bronzeDialog.close();
    });

    const silverOpen = document.querySelector("#silverOpen");
    const silverDialog = document.querySelector("#silverDialog");
    const silverClose = document.querySelector("#silverClose");

    silverOpen.addEventListener("click", () => {
        silverDialog.showModal();
    });
    silverClose.addEventListener("click", () => {
        silverDialog.close();
    });

    const goldOpen = document.querySelector("#goldOpen");
    const goldDialog = document.querySelector("#goldDialog");
    const goldClose = document.querySelector("#goldClose");

    goldOpen.addEventListener("click", () => {
        goldDialog.showModal();
    });
    goldClose.addEventListener("click", () => {
        goldDialog.close();
    });
}


const subFirstName = document.querySelector("#sub-firstName");

if (subFirstName) {
    const params = new URLSearchParams(window.location.search);

    subFirstName.textContent = params.get("firstName");
    document.querySelector("#sub-lastName").textContent = params.get("lastName");
    document.querySelector("#sub-email").textContent = params.get("emailAddress");
    document.querySelector("#sub-phone").textContent = params.get("phoneNumber");
    document.querySelector("#sub-business").textContent = params.get("businessName");

    const ts = params.get("timestamp");

    if (ts) {
        document.querySelector("#sub-timestamp").textContent = new Date(ts).toLocaleString();
    } else {
        document.querySelector("#sub-timestamp").textContent = "";
    }
}