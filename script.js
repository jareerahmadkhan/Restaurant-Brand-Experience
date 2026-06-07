
    // GIVING NAVBAR WHITE COLOR ON SCROLL

    
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });


    // GIVING FORM GMAIL ACCESS


  const form = document.getElementById("contactForm");
  
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop default form submit

    // get values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // build email body
    const subject = encodeURIComponent("New Contact Message from Website");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    // open email app
    window.location.href =
      `mailto:jareerahmad2010@gmail.com?subject=${subject}&body=${body}`;
  });  