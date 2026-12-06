// The same script is loaded on all six pages.
// Mobile navigation: show or hide the navigation links.
const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");
menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");
    if (navigation.classList.contains("open")) {
        menuButton.textContent = "Close menu";
    } else {
        menuButton.textContent = "Menu";
    }
});

// Product gallery: arrays hold the image information.
const galleryImage = document.getElementById("gallery-image");
if (galleryImage !== null) {
    const photos = [
        "images/purecare15-closed-transparent.webp",
        "images/purecare15-15-stages-inside.webp"
    ];
    const captions = ["Exterior view", "Internal filtration view"];
    const descriptions = [
        "Exterior view of the PureCare 15 stainless steel filter",
        "Opened filter showing the internal filtration cartridge"
    ];
    const firstImage = document.getElementById("first-image");
    const secondImage = document.getElementById("second-image");
    let imageIndex = 0;

    function showImage(index) {
        // Remainder arithmetic wraps the index around the array.
        imageIndex = (index + photos.length) % photos.length;
        galleryImage.setAttribute("src", photos[imageIndex]);
        galleryImage.setAttribute("alt", descriptions[imageIndex]);
        document.getElementById("gallery-caption").textContent = captions[imageIndex];
        document.getElementById("gallery-count").textContent = `${imageIndex + 1} / ${photos.length}`;
        firstImage.classList.remove("active");
        secondImage.classList.remove("active");
        if (imageIndex === 0) {
            firstImage.classList.add("active");
        } else {
            secondImage.classList.add("active");
        }
    }

    document.getElementById("previous-image").addEventListener("click", function () {
        showImage(imageIndex - 1);
    });
    document.getElementById("next-image").addEventListener("click", function () {
        showImage(imageIndex + 1);
    });
    firstImage.addEventListener("click", function () {
        showImage(0);
    });
    secondImage.addEventListener("click", function () {
        showImage(1);
    });
}

// FAQ accordion: open one answer at a time.
const questions = document.querySelectorAll(".faq-question");
for (const question of questions) {
    question.addEventListener("click", function () {
        const answer = question.parentElement.nextElementSibling;
        const wasOpen = answer.classList.contains("open");
        for (const otherQuestion of questions) {
            otherQuestion.parentElement.nextElementSibling.classList.remove("open");
            otherQuestion.lastElementChild.textContent = "+";
        }
        if (!wasOpen) {
            answer.classList.add("open");
            question.lastElementChild.textContent = "−";
        }
    });
}
