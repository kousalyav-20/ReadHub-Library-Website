function searchBooks() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let books = document.querySelectorAll(".book-card");

    books.forEach(function(book) {

        let title = book.querySelector("h3").textContent.toLowerCase();

        if (title.includes(input)) {
            book.style.display = "";
        } 
        else {
            book.style.display = "none";
        }

    });

}


// Member Login

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let message = document.getElementById("loginMessage");

    if (email !== "" && password !== "") {
        message.style.color = "green";
        message.textContent = "Login form submitted successfully!";
    }

});


// Member Registration

document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("registerName").value;
    let email = document.getElementById("registerEmail").value;
    let password = document.getElementById("registerPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("registerMessage");

    if (password !== confirmPassword) {

        message.style.color = "red";
        message.textContent = "Passwords do not match!";

    } else {

        message.style.color = "green";
        message.textContent = "Registration successful!";

    }

});


// Book Details and Availability

function showBookDetails(bookName) {

    let books = {

        python: {
            title: "Python Programming",
            author: "John Smith",
            category: "Programming",
            description: "Learn Python programming from basic to advanced concepts.",
            availability: "Available"
        },

        web: {
            title: "Web Design",
            author: "David Miller",
            category: "Web Technology",
            description: "Learn HTML, CSS and website designing.",
            availability: "Available"
        },

        java: {
            title: "Java Programming",
            author: "James Wilson",
            category: "Programming",
            description: "Learn Java programming and object-oriented concepts.",
            availability: "Not Available"
        },

        database: {
            title: "Database Management",
            author: "Robert Brown",
            category: "Database",
            description: "Learn SQL, DBMS and database concepts.",
            availability: "Available"
        }

    };

    let book = books[bookName];

    if (book) {

        document.getElementById("detailTitle").textContent = book.title;

        document.getElementById("detailAuthor").textContent =
            "Author: " + book.author;

        document.getElementById("detailCategory").textContent =
            "Category: " + book.category;

        document.getElementById("detailDescription").textContent =
            book.description;

        let status = document.getElementById("detailAvailability");

        status.textContent = book.availability;

        if (book.availability === "Available") {
            status.style.color = "green";
        } else {
            status.style.color = "red";
        }

        document.getElementById("bookDetails").scrollIntoView({
            behavior: "smooth"
        });

    }

}


// Contact Form Function

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("contactName").value;
    let email = document.getElementById("contactEmail").value;
    let message = document.getElementById("contactMessage").value;

    let status = document.getElementById("contactStatus");

    if (name !== "" && email !== "" && message !== "") {

        status.style.color = "green";

        status.textContent = "Thank you! Your message has been submitted.";

        document.getElementById("contactForm").reset();

    }

});



