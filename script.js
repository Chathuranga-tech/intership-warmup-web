<script>
  // Get current page filename
  const currentPage = window.location.pathname.split("/").pop();

  // Get all nav links
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');

    // Check if the link matches the current page
    if (linkHref === currentPage || (linkHref === "#" && currentPage === "")) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
</script>
