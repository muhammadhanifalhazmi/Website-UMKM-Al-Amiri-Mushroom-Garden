document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');

    function handleScroll() {
      if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }
    }

    window.addEventListener('scroll', handleScroll);
  });
  
  
 const description = document.querySelector('.description');
 const readMoreButton = document.getElementById('read-more-button');
 let expanded = false;

 readMoreButton.addEventListener('click', function() {
  if (expanded) {
      description.style.display = 'none';
      readMoreButton.textContent = 'Read More';
  } else {
      description.style.display = 'block';
      readMoreButton.textContent = 'Read Less';
  }
  expanded = !expanded;
  });
  
  
  
   $(document).ready(function () {
      $('.card').click(function () {
          var name = $(this).data('name');
          var price = $(this).data('price');
          var description = $(this).data('description');
          
          $('#productName').text(name);
          $('#productPrice').text(price);
          $('#productDescription').text(description);
          
          $('#productModalLabel').text(name);
          $('#modalProductDescription').text(description);
          
          $('.product-details').show();
      });
      
      $('#productModal').on('hidden.bs.modal', function () {
          $('.product-details').hide();
      });
  });
  
  
  
  
  



