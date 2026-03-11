$(document).ready(function() {
    
    // 1. Smooth hamburger toggle (NO preventDefault)
    $('.hamburger').click(function() {
        $('.nav-links').slideToggle(300);
    });
    
    // 2. Smooth dropdown animations ONLY
    $('.dropdown-checkbox').change(function() {
        var dropdownMenu = $(this).siblings('.dropdown-menu');
        if ($(this).is(':checked')) {
            dropdownMenu.slideDown(200);
        } else {
            dropdownMenu.slideUp(200);
        }
    });
    
    // 3. Sticky navbar ONLY
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('sticky');
        } else {
            $('.navbar').removeClass('sticky');
        }
    });
    
    // 4. Auto-close on resize
    $(window).resize(function() {
        if ($(window).width() > 900) {
            $('.nav-links').removeAttr('style');
            $('.menu-checkbox, .dropdown-checkbox').prop('checked', false);
        }
    });
});
